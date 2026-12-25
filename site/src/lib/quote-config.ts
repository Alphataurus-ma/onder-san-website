// Ids from the Wix Forms seed (site/seed-result.log). Data, not labels: the owner can rename or
// reorder fields in the dashboard and the page follows. UPLOAD_TARGET is the textarea that receives
// the uploaded documents' links; if the owner removes it, the uploader simply does not render.
export const QUOTE_FORM_ID = "808d199b-fafe-4faa-b022-d405cc03988a";
export const UPLOAD_TARGET = "belgeleriniz_8mvnx5";

/** The documents field of the live form. Field ids change when a form is recreated on another
 *  site (the old id was belgeleriniz_4zcln2), so fall back to the "Belgeleriniz" field by its
 *  id prefix or label; without either, the uploader does not render. */
export function resolveUploadTarget(
  fields: readonly { target: string; label?: string }[] | undefined,
  preferred: string = UPLOAD_TARGET,
): string | undefined {
  if (!fields) return undefined;
  if (fields.some((f) => f.target === preferred)) return preferred;
  return (
    fields.find((f) => f.target.startsWith("belgeleriniz_")) ??
    fields.find((f) => f.label?.trim().toLocaleLowerCase("tr") === "belgeleriniz")
  )?.target;
}
