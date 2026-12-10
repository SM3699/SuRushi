import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import WantMore from "./WantMore";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imgUrl="media/images/kite.png"
        productName="SuRushi Terminal"
        productDescription="Fast simulated trading terminal with delayed NSE quotes, 5D/1M/3M price charts, searchable NIFTY 50 watchlist, and instant virtual order execution."
      />
      <RightSection
        imgUrl="media/images/console.png"
        productName="Portfolio &amp; Trade Book"
        productDescription="Track weighted-average holdings, open positions, allocation charts, order history, and per-trade realised P&L in one unified dashboard."
      />
      <LeftSection
        imgUrl="media/images/products-coin.png"
        productName="Virtual Wallet &amp; Margin"
        productDescription="Start with ₹1,00,000 in virtual INR, practice adding or withdrawing simulated funds, and reset your portfolio anytime to test new strategies."
      />
      <WantMore />
      <Universe />
    </>
  );
}

export default ProductPage;
