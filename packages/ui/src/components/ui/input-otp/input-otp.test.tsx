import { fireEvent, render, screen } from "@testing-library/react";

import { InputOTP } from "@/components/ui/input-otp";

describe("InputOTP", () => {
  it("renders the expected number of slots", () => {
    render(<InputOTP length={4} separatorAt={2} />);

    expect(screen.getAllByRole("textbox")).toHaveLength(4);
    expect(screen.getByText("-")).toBeInTheDocument();
  });

  it("accepts only numeric input and emits onValueChange", () => {
    const onValueChange = jest.fn();
    render(<InputOTP length={4} onValueChange={onValueChange} />);

    const firstSlot = screen.getByRole("textbox", { name: "OTP digit 1" });
    fireEvent.change(firstSlot, { target: { value: "a9" } });

    expect(firstSlot).toHaveValue("9");
    expect(onValueChange).toHaveBeenCalledWith("9");
  });
});
