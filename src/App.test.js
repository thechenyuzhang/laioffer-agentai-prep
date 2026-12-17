import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/ChatComponent", () => () => null);
jest.mock("./components/PdfUploader", () => () => null);

test("shows the document chat workspace", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Agent AI" })).toBeInTheDocument();
});
