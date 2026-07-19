import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Hero from "../landing-page/home/Hero";

describe("Hero Component", () => {
    test("renders hero img", () => {
        render(<Hero />);
        const heroImage = screen.getByAltText("Home Image");
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "media/images/heroHomeLanding.svg");
    });
});