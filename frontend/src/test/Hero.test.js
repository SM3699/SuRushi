import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Hero from "../landing-page/home/Hero";

describe("Hero Component", () => {
  test("renders hero img and CTA", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );
    const heroImage = screen.getByAltText("Home Image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/heroHomeLanding.svg");
    expect(screen.getByRole("button", { name: /sign up for free/i })).toBeInTheDocument();
  });
});
