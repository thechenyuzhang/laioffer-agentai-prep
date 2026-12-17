import React from "react";
import axios from "axios";
import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";
import { DOMAIN } from "../api";

export default function PdfUploader({ onDocument }) {
  const latest = React.useRef(0);
  const upload = async ({ file, onSuccess, onError }) => {
    const sequence = ++latest.current;
    const data = new FormData();
    data.append("file", file);
    try {
      const response = await axios.post(DOMAIN + "/upload", data);
      const id = response.headers["x-document-id"];
      if (!id) throw new Error("Missing document ID");
      if (sequence !== latest.current) return;
      onDocument(id);
      onSuccess(response.data);
      message.success("PDF selected for new questions.");
    } catch {
      if (sequence !== latest.current) return;
      onError(new Error("Upload failed"));
      message.error("PDF upload failed. Your previous selection is unchanged.");
    }
  };

  return (
    <Upload.Dragger
      accept=".pdf"
      maxCount={1}
      showUploadList={{ showRemoveIcon: false }}
      customRequest={upload}
    >
      <p className="ant-upload-drag-icon"><InboxOutlined /></p>
      <p className="ant-upload-text">Drop a PDF here or click to select one</p>
      <p className="ant-upload-hint">
        One PDF up to 10 MiB. Wait for confirmation before asking a question.
        Use only material you can share with external providers.
      </p>
    </Upload.Dragger>
  );
}
