use super::*;

fn report() -> Vec<String> {
    // The last two matching rules used to select result 9. Include the side
    // panel on one row, as in the narrow OpenCode viewport.
    [
        "├────┼───────────────────────────┼────────────┤",
        "│ 9  │ GittiGidiyor Ürünleri     │ shop       │ 59% used",
        "│    │ Avantajları               │            │",
        "├────┼───────────────────────────┼────────────┤",
        "│ 10 │ > a quoted prompt         │ other      │",
        "└────┴───────────────────────────┴────────────┘  59% context used",
        "Browser closed.",
        "Build · model · 5m 19s",
    ]
    .map(str::to_string)
    .to_vec()
}

#[test]
fn results_are_not_input_even_with_no_composer_or_a_partial_redraw() {
    let mut screen = report();
    assert_eq!(input_box_text(&screen), None);
    screen.extend(
        [
            "┃",
            "┃",
            "┃",
            "┃  Build auto · model provider",
            "╹▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀",
            "~/project",
        ]
        .map(str::to_string),
    );
    assert_eq!(input_box_text(&screen).as_deref(), Some(""));
    assert!(!box_has_unsent_draft(&screen));
    assert_eq!(submit_still_pending(&screen, "/compact"), Some(false));
}

#[test]
fn opencode_drafts_win_over_previous_tables_quotes_and_prompts() {
    let mut screen = report();
    screen.extend(
        [
            "──────────────────",
            "> previous quote",
            "──────────────────",
            "",
            "┃",
            "┃  a real draft",
            "┃  second line",
            "┃",
            "┃  Plan · my model",
            "╹▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀",
            "~/project",
        ]
        .map(str::to_string),
    );
    assert_eq!(
        input_box_text(&screen).as_deref(),
        Some("a real draft second line")
    );
    assert!(box_has_unsent_draft(&screen));
    screen[13] = "┃ /compact".into();
    screen[14] = "┃".into();
    assert_eq!(submit_still_pending(&screen, "/compact"), Some(true));
    screen[13] = "┃ Ask anything about this real project".into();
    assert!(box_has_unsent_draft(&screen));
    screen[13] = "┃ Ask anything... \"Fix a TODO\"".into();
    assert!(!box_has_unsent_draft(&screen));
}

#[test]
fn a_table_cannot_supply_an_antigravity_prompt_or_hide_a_live_draft() {
    let mut table = report();
    table[1] = "│ > a quote from a report │".into();
    table.push("? for shortcuts".into());
    assert!(!antigravity_composer_ready(&table));
    table.extend(
        [
            "─────────────",
            "> draft",
            "─────────────",
            "? for shortcuts",
        ]
        .map(str::to_string),
    );
    assert_eq!(input_box_text(&table).as_deref(), Some("draft"));
    assert!(box_has_unsent_draft(&table));
}
