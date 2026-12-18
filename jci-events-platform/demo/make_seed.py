# Writes seed.sql: made-up people for trying the platform locally.
# Run: python3 demo/make_seed.py  (then load it with wrangler, see docs/SETUP.md)
import random, secrets
random.seed(7)
FIRST = ["Ada","Bola","Chidi","Dami","Efe","Femi","Grace","Hauwa","Ike","Jide","Kemi","Lola","Musa","Ngozi","Ola","Pius","Rita","Sani","Tobi","Uche","Vera","Wale","Yemi","Zara"]
LAST = ["Adeyemi","Bello","Okafor","Eze","Ibrahim","Nwosu","Ogun","Lawal","Danjuma","Abubakar","Okoro","Yusuf"]
ORGS = ["Northwind Ltd","Bluefield Bank","Greenway Foods","Harbor Logistics","Summit Health","Brightpath Schools",""]
T = "2027-10-01T09:00:00Z"
def q(v): return "NULL" if v is None else "'" + str(v).replace("'", "''") + "'"
out = ["-- Made-up demo data. Every name, email and phone number here is invented.", "-- Load only into a test database.", ""]
n = 0
def reg(tier, status, name, email, org, amount, size=1):
    global n
    n += 1
    ref = f"EVT27-{n:03d}"
    out.append(f"INSERT INTO registrations (ref, secret, tier, size, amount, status, name, email, phone, organisation, situation, created_at, updated_at, verified_at, verified_by, sent_at) VALUES "
               f"({q(ref)}, {q(secrets.token_hex(8))}, {q(tier)}, {size}, {amount}, {q(status)}, {q(name)}, {q(email)}, '+000 000 0000', {q(org)}, 'employed', {q(T)}, {q(T)}, "
               f"{q(T) if status=='sent' else 'NULL'}, {q('admin@example.org') if status=='sent' else 'NULL'}, {q(T) if status=='sent' else 'NULL'});")
    return ref
def ticket(ref, tref, kind, name, email, org):
    out.append(f"INSERT INTO tickets (token, reg_ref, ticket_ref, kind, name, email, organisation, org_key, created_at, sent_at, days) VALUES "
               f"({q(secrets.token_hex(12))}, {q(ref)}, {q(tref)}, {q(kind)}, {q(name)}, {q(email)}, {q(org)}, {q(org.lower().split()[0] if org else None)}, {q(T)}, {q(T)}, 'both');")
people = [(f, random.choice(LAST)) for f in FIRST]
for i, (f, l) in enumerate(people):
    name = f"{f} {l}"; email = f"{f.lower()}.{l.lower()}@example.com"; org = random.choice(ORGS)
    if i < 16:
        tier = "member" if i % 4 == 0 else "standard"
        ref = reg(tier, "sent", name, email, org, 8000 if tier == "member" else 10000)
        ticket(ref, ref, tier, name, email, org)
    elif i < 20:
        reg("standard", "awaiting", name, email, org, 10000)
    else:
        out.append(f"INSERT INTO members (code, name, email, status, added_at, added_by) VALUES ({q(f[:1]+l[:1]+str(100+i))}, {q(name)}, {q(email)}, 'member', {q(T)}, 'demo');")
# one corporate team of three
ref = reg("corporate", "sent", None, "hr@northwind.example.com", "Northwind Ltd", 40000, 3)
for k, f in enumerate(["Kunle Ade", "Mary Oke", "Tunde Bayo"], 1):
    ticket(ref, f"{ref}-{k}", "corporate", f, f.split()[0].lower() + "@northwind.example.com", "Northwind Ltd")
out.append("UPDATE counters SET n = %d WHERE name = 'main';" % n)
open(__file__.replace("make_seed.py", "seed.sql"), "w").write("\n".join(out) + "\n")
print("wrote", len(out), "lines")
