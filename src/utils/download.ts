export const downloadFile = (options: {
  filename: string;
  content: string | Uint8Array;
  mimeType: string;
}) => {
  const { filename, content, mimeType } = options;

  const blob = new Blob([content as unknown as BlobPart], { type: mimeType });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
