module.exports = {
  apps: [
    {
      name: "ma-bin-portfolio",
      script: "node_modules/next/dist/bin/next",
      args: "start -H 127.0.0.1 -p 3000",
      cwd: "/var/www/ma-bin-portfolio/current",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
        HOSTNAME: "127.0.0.1"
      },
      error_file: "/var/www/ma-bin-portfolio/logs/error.log",
      out_file: "/var/www/ma-bin-portfolio/logs/out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss"
    }
  ]
};
