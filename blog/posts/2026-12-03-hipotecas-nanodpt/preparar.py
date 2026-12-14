"""Reconstruye las matrices, particiones y pesos desde los tres archivos originales."""
from pathlib import Path
import hashlib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler

files = {
    "Time_Series_Lab_sampled.csv": "6bfbcb2d08dd751f679cc18da151bcf5",
    "TIme_Series_Lab_Origin_sampled.csv": "f3cb18e36cfbf2c5d687bc2a8649b0d2",
    "nanodpt.pt": "e7764dcaffbad771f750172fe336b471",
}
for name, expected in files.items():
    if hashlib.md5(Path(name).read_bytes()).hexdigest() != expected:
        raise ValueError(f"Archivo distinto del tutorial: {name}")


df = pd.read_csv("Time_Series_Lab_sampled.csv", dtype={"CURRENT_LOAN_DELINQUENCY_STATUS": str})
static_df = pd.read_csv("TIme_Series_Lab_Origin_sampled.csv")
df["REPORTING_PERIOD"] = pd.to_datetime(df["REPORTING_PERIOD"].astype(str), format="%Y%m")
df = df.sort_values(["LOAN_NUMBER", "REPORTING_PERIOD"]).reset_index(drop=True)
status = pd.to_numeric(df["CURRENT_LOAN_DELINQUENCY_STATUS"], errors="coerce").fillna(1)   # "RA" -> 1
df["DELINQUENT"] = (status > 0).astype(int)

TARGET_START = pd.Timestamp("2024-04-01")
target = df[df.REPORTING_PERIOD >= TARGET_START].groupby("LOAN_NUMBER")["DELINQUENT"].max()
obs = df[df.REPORTING_PERIOD < TARGET_START].copy()          # the observation window only

SERIES = ["CURRENT_ACTUAL_UPB", "LOAN_AGE", "REMAINING_MONTHS", "CURRENT_INTEREST_RATE",
          "CURRENT_NON_INTEREST_BEARING_UPB", "ESTIMATED_LOAN_TO_VALUE", "INTEREST_BEARING_UPB", "DELINQUENT"]
obs["ESTIMATED_LOAN_TO_VALUE"] = obs["ESTIMATED_LOAN_TO_VALUE"].replace(999, np.nan)        # 999: not available
obs["ESTIMATED_LOAN_TO_VALUE"] = obs.groupby("LOAN_NUMBER")["ESTIMATED_LOAN_TO_VALUE"].ffill()
obs["ESTIMATED_LOAN_TO_VALUE"] = obs.groupby("LOAN_NUMBER")["ESTIMATED_LOAN_TO_VALUE"].bfill()

loans = np.sort(obs.LOAN_NUMBER.unique())
T = int(obs.groupby("LOAN_NUMBER").size().iloc[0])
# El reshape solo es válido si cada préstamo tiene el mismo calendario completo.
if obs.duplicated(["LOAN_NUMBER", "REPORTING_PERIOD"]).any():
    raise ValueError("El panel tiene meses duplicados por préstamo")
if not obs.groupby("LOAN_NUMBER").size().eq(T).all() or obs.REPORTING_PERIOD.nunique() != T:
    raise ValueError("Los préstamos no comparten un panel mensual completo")
if df.REPORTING_PERIOD.max() != pd.Timestamp("2024-06-01"):
    raise ValueError("El horizonte del tutorial debe terminar en junio de 2024")
X_raw = obs[SERIES].to_numpy(dtype=np.float32).reshape(len(loans), T, len(SERIES))   # (loans, months, variables)
y = target.reindex(loans).to_numpy(dtype=np.float32)
if not np.isin(y, [0, 1]).all():
    raise ValueError("Cada préstamo debe tener una respuesta binaria observada")

idx_train, idx_test = train_test_split(np.arange(len(loans)), test_size=0.2, stratify=y, random_state=42)
ltv = SERIES.index("ESTIMATED_LOAN_TO_VALUE")
X_raw[:, :, ltv] = np.where(np.isnan(X_raw[:, :, ltv]), np.nanmedian(X_raw[idx_train, :, ltv]), X_raw[:, :, ltv])

# Window summaries (40 features)
W = np.concatenate([X_raw[:, -1, :], X_raw[:, -3:, :].mean(1), X_raw[:, -12:, :].mean(1),
                    X_raw[:, -12:, :].min(1), X_raw[:, -12:, :].max(1)], axis=1)
dq = SERIES.index("DELINQUENT")
current = X_raw[:, -1, dq] == 0                             # loans not delinquent in March 2024

# Static variables (16 features)
st = static_df.set_index("LOAN_NUMBER").reindex(loans)
NUMERIC = ["CREDIT_SCORE", "CLTV", "DTI_RATIO", "ORIGINAL_UPB", "ORIGINAL_LOAN_TERM", "NUMBER_OF_BORROWERS"]
CATEGORICAL = ["FIRST_TIME_HOMEBUYER", "OCCUPANCY_STATUS", "PROPERTY_TYPE"]
num = st[NUMERIC].astype(float)
num["CREDIT_SCORE"] = num["CREDIT_SCORE"].replace(9999, np.nan)
num["DTI_RATIO"] = num["DTI_RATIO"].replace(999, np.nan)
num = num.fillna(num.iloc[idx_train].median())
scaler = StandardScaler().fit(num.iloc[idx_train])
encoder = OneHotEncoder(sparse_output=False, handle_unknown="ignore").fit(st[CATEGORICAL].iloc[idx_train])
S = np.concatenate([scaler.transform(num), encoder.transform(st[CATEGORICAL])], axis=1).astype(np.float32)
WS = np.concatenate([W, S], axis=1)

print(f"Panel {X_raw.shape}; positives {y.mean():.2%}; train {len(idx_train):,}, test {len(idx_test):,}")
print(f"Features: windows {W.shape[1]}, static {S.shape[1]}, both {WS.shape[1]}")
pos_train, neg_train = idx_train[y[idx_train] == 1], idx_train[y[idx_train] == 0]


def draw_context(n, balanced, seed, pool=None):
    """Indices of n context rows from the training loans (or another pool): random, or a quarter positives."""
    pool = idx_train if pool is None else pool
    r = np.random.default_rng(seed)
    if not balanced:
        return r.choice(pool, n, replace=False)
    pos, neg = pool[y[pool] == 1], pool[y[pool] == 0]
    k = min(n // 4, len(pos))
    return np.concatenate([r.choice(pos, k, replace=False), r.choice(neg, n - k, replace=False)])



static_names = NUMERIC + list(encoder.get_feature_names_out(CATEGORICAL))
names = [f"{s}_{agg}" for agg in ("last", "mean3", "mean12", "min12", "max12") for s in SERIES] + static_names
out = Path("intermedio")
out.mkdir(exist_ok=True)
pd.DataFrame(WS, columns=names).to_csv(out / "x.csv.gz", index=False, float_format="%.9g")
pd.DataFrame(dict(id=loans, mora=y.astype(int), al_dia=current, meses_mora=X_raw[:,:,dq].sum(1))).to_csv(out/"clientes.csv",index=False)
for name,ix in [("train",idx_train),("test",idx_test),("aleatorio",draw_context(1024,False,0)),("enriquecido",draw_context(1024,True,0))]:
    np.savetxt(out/(name+".txt"), ix+1, fmt="%d")
import torch
ck = torch.load("nanodpt.pt", map_location="cpu", weights_only=True)
weights = {name: tensor.detach().numpy() for name,tensor in ck["state_dict"].items()}
rows=[]
for name,a in weights.items():
    a.astype("<f4").tofile(out/(name+".bin"))
    rows.append((name,a.shape[0],a.shape[1] if a.ndim==2 else 0))
pd.DataFrame(rows,columns=["name","rows","cols"]).to_csv(out/"weights.csv",index=False)

