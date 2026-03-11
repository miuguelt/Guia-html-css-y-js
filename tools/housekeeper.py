import os
import shutil
import glob

# HOUSEKEEPER BOT v1.0
# Designed for Antigravity Global Context Cleanliness

ROOTS_TO_CLEAN = [
    r"C:\Users\Miguel",
    r"c:\Users\Miguel\Documents\GitHub\Guia html css y js"
]

# Patterns and their target subfolders (relative to root or absolute)
RULES = [
    # Visual verifications to project assets
    {"pattern": "spotlight_*.png", "target": "assets/verification", "scope": "project"},
    # Maps to agents folder
    {"pattern": "CORTEX_MAP.md", "target": ".agents/maps", "scope": "project"},
    # Accidental JSONs in user root
    {"pattern": "gen-lang-client-*.json", "target": ".antigravity/secrets", "scope": "user"},
    {"pattern": "gcp-oauth.keys.json", "target": ".antigravity/secrets", "scope": "user"},
    # CSS base to shared assets
    {"pattern": "glasslearn_base.css", "target": ".antigravity/shared_assets", "scope": "user"},
]

def clean():
    print("🧹 Starting Antigravity Housekeeper...")
    for root in ROOTS_TO_CLEAN:
        if not os.path.exists(root): continue
        print(f"Checking root: {root}")
        
        is_user_root = root.lower() == r"c:\users\miguel"
        
        for rule in RULES:
            # Filter by scope
            if rule["scope"] == "user" and not is_user_root: continue
            if rule["scope"] == "project" and is_user_root: continue
            
            files = glob.glob(os.path.join(root, rule["pattern"]))
            if not files: continue
            
            target_dir = rule["target"]
            if not os.path.isabs(target_dir):
                target_dir = os.path.join(root, target_dir)
            
            if not os.path.exists(target_dir):
                os.makedirs(target_dir)
                
            for f in files:
                dest = os.path.join(target_dir, os.path.basename(f))
                print(f"  -> Moving {os.path.basename(f)} to {rule['target']}")
                shutil.move(f, dest)

if __name__ == "__main__":
    clean()
    print("✨ Cleanup complete. Roots are solid.")
