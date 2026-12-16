/** Deletes uploaded images older than 24 hours that no page, service, gallery item or review uses. */
import { loadEnvConfig } from "@next/env";
import mongoose from "mongoose";
import { cleanOrphanedUploads } from "@/lib/uploads";

loadEnvConfig(process.cwd());
cleanOrphanedUploads()
  .then((count) => console.log(`Removed ${count} unused image(s).`))
  .catch((error) => {
    console.error("Cleanup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
