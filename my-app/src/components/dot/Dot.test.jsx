import React from "react";
import { render, screen, rerender } from "@testing-library/react";
import Dot from "./Dot";

describe("Dot", () => {
  test("renders with correct class, test id, aria label, and inline styles", () => {
    render(<Dot id="p1" x={12} y={34} color="#123456" />);

    const elByTestId = screen.getByTestId("point");
    const elByAria = screen.getByLabelText("point");
    expect(elByTestId).toBe(elByAria);

    expect(elByTestId).toHaveClass("dot");

    expect(elByTestId.style.left).toBe("12px");
    expect(elByTestId.style.top).toBe("34px");
    expect(elByTestId.style.backgroundColor).toBe("rgb(18, 52, 86)");
  });

  test("updates position and color when props change", () => {
    const { rerender } = render(<Dot id="p2" x={0} y={0} color="red" />);
    const el = screen.getByTestId("point");

    expect(el.style.left).toBe("0px");
    expect(el.style.top).toBe("0px");
    expect(el.style.backgroundColor).toBe("red");

    rerender(<Dot id="p2" x={99} y={101} color="blue" />);

    expect(el.style.left).toBe("99px");
    expect(el.style.top).toBe("101px");
    expect(el.style.backgroundColor).toBe("blue");
  });
});
