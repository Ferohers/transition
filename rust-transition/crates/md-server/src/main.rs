use md_providers::antigravity_acp::{NATIVE_READ_GUARD_ARG, run_native_read_guard};
use std::{io, path::PathBuf};

fn main() -> anyhow::Result<()> {
    let mut args = std::env::args_os().skip(1);
    if args.next().is_some_and(|arg| arg == NATIVE_READ_GUARD_ARG) {
        let workspace = args.next().map(PathBuf::from).unwrap_or_default();
        let files = args.map(PathBuf::from).collect();
        run_native_read_guard(workspace, files, io::stdin().lock(), io::stdout().lock())?;
        return Ok(());
    }
    md_server::launch_if_requested()?;
    serve()
}

#[tokio::main]
async fn serve() -> anyhow::Result<()> {
    md_server::run_server().await
}
