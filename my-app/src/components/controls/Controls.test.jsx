import { render, screen, fireEvent } from "@testing-library/react";
import Controls from "./Controls";

describe("Controls", () => {
  test("renders with disabled buttons when canUndo/canRedo are false", () => {
    const onUndo = jest.fn();
    const onRedo = jest.fn();

    render(
      <Controls
        canUndo={false}
        canRedo={false}
        historyLen={1}
        futureLen={0}
        onUndo={onUndo}
        onRedo={onRedo}
      />
    );

    const undoBtn = screen.getByRole("button", { name: /undo/i });
    const redoBtn = screen.getByRole("button", { name: /redo/i });

    expect(undoBtn).toBeDisabled();
    expect(redoBtn).toBeDisabled();

    expect(undoBtn).toHaveTextContent("Undo (0)");
    expect(redoBtn).toHaveTextContent("Redo (0)");

    fireEvent.click(undoBtn);
    fireEvent.click(redoBtn);
    expect(onUndo).not.toHaveBeenCalled();
    expect(onRedo).not.toHaveBeenCalled();
  });

  test("renders enabled buttons and calls handlers when clicked", () => {
    const onUndo = jest.fn();
    const onRedo = jest.fn();

    render(
      <Controls
        canUndo={true}
        canRedo={true}
        historyLen={3}
        futureLen={2}
        onUndo={onUndo}
        onRedo={onRedo}
      />
    );

    const undoBtn = screen.getByRole("button", { name: /undo/i });
    const redoBtn = screen.getByRole("button", { name: /redo/i });

    expect(undoBtn).not.toBeDisabled();
    expect(redoBtn).not.toBeDisabled();

    expect(undoBtn).toHaveTextContent("Undo (2)");
    expect(redoBtn).toHaveTextContent("Redo (2)");

    fireEvent.click(undoBtn);
    fireEvent.click(redoBtn);

    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(onRedo).toHaveBeenCalledTimes(1);
  });
});
