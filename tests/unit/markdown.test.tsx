import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Markdown } from "@/components/article/markdown";

describe("Markdown", () => {
  it("does not execute or render author-supplied script elements", () => {
    const { container } = render(
      <Markdown
        content={
          "# Safe\n\n<script>window.pwned = true</script>\n\n[Source](https://example.com)"
        }
      />,
    );
    expect(container.querySelector("script")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Source" })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });

  it("supports GFM tables without accepting raw form elements", () => {
    const { container } = render(
      <Markdown
        content={"| A | B |\n|---|---|\n| 1 | 2 |\n\n<form><input /></form>"}
      />,
    );
    expect(container.querySelector("table")).toBeInTheDocument();
    expect(container.querySelector("form")).not.toBeInTheDocument();
  });

  it("renders LaTeX formulas using KaTeX for inline and display math", () => {
    const { container } = render(
      <Markdown
        content={
          "Inline $E = mc^2$ and single-line display: $$\\text{Loss} = 0$$\n\nAnd block display:\n\n$$\n\\sigma = 1\n$$"
        }
      />,
    );
    expect(container.querySelectorAll(".katex").length).toBe(3);
    expect(container.querySelector(".katex-display")).toBeInTheDocument();
  });

  it("escapes literal dollar amounts properly", () => {
    const text =
      "You win \\$1 with probability 49.5% and lose \\$1 with probability 50.5%.";
    const { container } = render(<Markdown content={text} />);
    expect(container.querySelector(".katex")).not.toBeInTheDocument();
    expect(container.textContent).toContain(
      "You win $1 with probability 49.5% and lose $1 with probability 50.5%.",
    );
  });
});
