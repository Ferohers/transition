use super::*;
use serde_json::json;

fn candidate() -> Candidate {
    Candidate::new("a".repeat(40), format!("sha256:{}", "1".repeat(64))).unwrap()
}

fn finished() -> serde_json::Value {
    json!({"finished":1.5, "cycles":3, "handoffs":9, "restarts":1, "lost":0, "duplicates":0})
}

#[test]
fn requires_immutable_inputs_and_one_matching_amd64_office_image() {
    let c = candidate();
    assert!(Candidate::new(c.revision.clone(), "office:latest".into()).is_err());
    assert!(Candidate::new("a".repeat(7), c.image_id.clone()).is_err());
    let image = json!({"Id":c.image_id, "Architecture":"amd64", "Os":"linux",
        "Config":{"Labels":{"org.opencontainers.image.revision":c.revision}}});
    let check = |value: serde_json::Value| c.check_image(value.to_string().as_bytes());
    check(json!([image])).unwrap();
    assert!(check(json!([image, image])).is_err());
    for key in ["Id", "Architecture", "Os", "Config"] {
        let mut wrong = image.clone();
        wrong[key] = if key == "Config" {
            json!({"Labels":{"org.opencontainers.image.revision":"b".repeat(40)}})
        } else {
            json!("other")
        };
        assert!(check(json!([wrong])).is_err());
    }
}

#[test]
fn only_accept_the_final_record_with_complete_delivery_and_restart_counts() {
    let valid = finished();
    Totals::from_log(&format!("{{}}\n{valid}\n")).unwrap();
    for text in ["", "{}", &format!("{valid}\ntruncated")] {
        assert!(Totals::from_log(text).is_err());
    }
    for (key, value) in [
        ("cycles", 2),
        ("handoffs", 8),
        ("restarts", 0),
        ("duplicates", 1),
        ("lost", 1),
        ("finished", 0),
    ] {
        let mut wrong = valid.clone();
        wrong[key] = json!(value);
        assert!(Totals::from_log(&wrong.to_string()).is_err(), "{key}");
    }
}

#[test]
fn promotion_rejects_a_replaced_tag_even_with_the_same_commit_label() {
    let c = candidate();
    let report = json!({"candidate": c, "totals":finished()}).to_string();
    c.check_prior(report.as_bytes()).unwrap();
    let replacement = Candidate::new(c.revision, format!("sha256:{}", "2".repeat(64))).unwrap();
    assert!(replacement.check_prior(report.as_bytes()).is_err());
}
