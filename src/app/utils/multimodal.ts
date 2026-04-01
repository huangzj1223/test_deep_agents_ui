/**
 * 版权所有 (c) 2023-2026 北京慧测信息技术有限公司(但问智能) 保留所有权利。
 * 
 * 本代码版权归北京慧测信息技术有限公司(但问智能)所有，仅用于学习交流目的，未经公司商业授权，
 * 不得用于任何商业用途，包括但不限于商业环境部署、售卖或以任何形式进行商业获利。违者必究。
 * 
 * 授权商业应用请联系微信：huice666
 */
// FIXME  MC80OmFIVnBZMlhwdTRUbGphRG1zWjg2UkdKRE13PT06MjVhZGY5NjY=

import { ContentBlock } from "@langchain/core/messages";
import { toast } from "sonner";
// FIXME  MS80OmFIVnBZMlhwdTRUbGphRG1zWjg2UkdKRE13PT06MjVhZGY5NjY=

// Helper to get robust MIME type
export function getMimeType(file: File): string {
  if (file.type && file.type !== "application/octet-stream") return file.type;
  if (/\.pdf$/i.test(file.name)) return "application/pdf";
  if (/\.doc$/i.test(file.name)) return "application/msword";
  if (/\.docx$/i.test(file.name)) return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  if (/\.png$/i.test(file.name)) return "image/png";
  if (/\.jpe?g$/i.test(file.name)) return "image/jpeg";
  if (/\.gif$/i.test(file.name)) return "image/gif";
  if (/\.webp$/i.test(file.name)) return "image/webp";
  return file.type;
}

// Returns a Promise of a typed multimodal block for images or PDFs
export async function fileToContentBlock(
  file: File,
): Promise<ContentBlock.Multimodal.Data> {
  const supportedImageTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
  ];
  const supportedFileTypes = [
    ...supportedImageTypes,
    "application/pdf",
    "application/msword", // .doc
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
  ];

  const fileType = getMimeType(file);
  const isDoc = /\.docx?$/i.test(file.name);

  if (!supportedFileTypes.includes(fileType) && !isDoc) {
    toast.error(
      `Unsupported file type: ${fileType}. Supported types are: ${supportedFileTypes.join(", ")}`,
    );
    return Promise.reject(new Error(`Unsupported file type: ${fileType}`));
  }

  const data = await fileToBase64(file);

  if (supportedImageTypes.includes(fileType) || /\.(png|jpe?g|gif|webp)$/i.test(file.name)) {
    return {
      type: "image",
      mimeType: fileType || "image/jpeg",
      data,
      metadata: { name: file.name },
    };
  }

  // PDF or Document
  return {
    type: "file",
    mimeType: fileType || "application/pdf",
    data,
    metadata: { filename: file.name },
  };
}
// TODO  Mi80OmFIVnBZMlhwdTRUbGphRG1zWjg2UkdKRE13PT06MjVhZGY5NjY=

// Helper to convert File to base64 string
export async function fileToBase64(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Remove the data:...;base64, prefix
      resolve(result.split(",")[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Type guard for Base64ContentBlock
export function isBase64ContentBlock(
  block: unknown,
): block is ContentBlock.Multimodal.Data {
  if (typeof block !== "object" || block === null || !("type" in block))
    return false;
  // file type (legacy)
  if (
    (block as { type: unknown }).type === "file" &&
    "mimeType" in block &&
    typeof (block as { mimeType?: unknown }).mimeType === "string" &&
    ((block as { mimeType: string }).mimeType.startsWith("image/") ||
      (block as { mimeType: string }).mimeType === "application/pdf" ||
      (block as { mimeType: string }).mimeType === "application/msword" ||
      (block as { mimeType: string }).mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
  ) {
    return true;
  }
  // image type (new)
  if (
    (block as { type: unknown }).type === "image" &&
    "mimeType" in block &&
    typeof (block as { mimeType?: unknown }).mimeType === "string" &&
    (block as { mimeType: string }).mimeType.startsWith("image/")
  ) {
    return true;
  }
  return false;
}
// FIXME  My80OmFIVnBZMlhwdTRUbGphRG1zWjg2UkdKRE13PT06MjVhZGY5NjY=
