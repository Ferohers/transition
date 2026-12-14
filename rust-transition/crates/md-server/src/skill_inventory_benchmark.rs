use super::{list_bundled_skills, list_local_skills};
use serde_json::Value;
use std::{fs, hint::black_box, path::Path, time::Instant};

const SKILLS: usize = 64;
const WARM_SAMPLES: usize = 30;

fn seed_inventory(root: &Path) {
    let reference = vec![b'x'; 32 * 1024];
    for index in 0..SKILLS {
        let skill = root.join(format!("fixture-{index:02}"));
        let references = skill.join("references");
        fs::create_dir_all(&references).unwrap();
        fs::write(
            skill.join("SKILL.md"),
            "---\ndescription: Benchmark skill\n---\n# Fixture\n",
        )
        .unwrap();
        for index in 0..6 {
            fs::write(references.join(format!("reference-{index}.md")), &reference).unwrap();
        }
    }
}

fn measure(label: &str, read: impl Fn() -> Vec<Value>) {
    let sample = || {
        let start = Instant::now();
        let inventory = black_box(read());
        let elapsed = start.elapsed().as_secs_f64() * 1000.0;
        assert_eq!(inventory.len(), SKILLS);
        assert!(inventory.iter().all(|entry| entry["version"].is_string()));
        elapsed
    };
    let cold = sample();
    let mut warm: Vec<_> = (0..WARM_SAMPLES).map(|_| sample()).collect();
    warm.sort_by(f64::total_cmp);
    let middle = WARM_SAMPLES / 2;
    let median = (warm[middle - 1] + warm[middle]) / 2.0;
    let p95 = warm[(WARM_SAMPLES * 95).div_ceil(100) - 1];
    println!(
        "{label}: first={cold:.2} ms, warm p50={median:.2} ms, warm p95={p95:.2} ms (n={WARM_SAMPLES})"
    );
}

#[test]
#[ignore = "manual timing benchmark; run alone with --release and --nocapture"]
fn skill_inventory_benchmark() {
    let fixture =
        std::env::temp_dir().join(format!("office-skill-benchmark-{}", uuid::Uuid::new_v4()));
    let resources = fixture.join("resources");
    let local = fixture.join("local");
    seed_inventory(&resources.join("skills"));
    seed_inventory(&local.join(".agents/skills"));
    measure("Bundled", || list_bundled_skills(&resources));
    measure("Local", || list_local_skills(&local));
    fs::remove_dir_all(fixture).unwrap();
}
