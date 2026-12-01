#[tokio::main]
async fn main() -> anyhow::Result<()> {
    md_server::run_server().await
}
