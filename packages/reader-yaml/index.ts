import type { MessageObject, MessagesReader } from "intor";
import fs from "node:fs/promises";
import { parse } from "yaml";

/**
 * Read a YAML source and return a Messages-like object.
 *
 * @example
 * ```ts
 * // File: messages/en-US/faq.yaml
 * //
 * // question: Is coding fun?
 * // answer:
 * //   Yes
 *
 * t("faq.question")
 * // => "Is coding fun?"
 * ```
 */
export const yamlReader: MessagesReader = async (
  filePath,
  readFile = fs.readFile,
): Promise<MessageObject> => {
  // --------------------------------------------------
  // Read file
  // --------------------------------------------------
  const raw = await readFile(filePath, "utf8");

  // --------------------------------------------------
  // Parse content
  // --------------------------------------------------
  const data = parse(raw) as MessageObject;

  return data;
};
