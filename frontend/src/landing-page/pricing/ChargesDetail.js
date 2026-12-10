import React from "react";

function ChargesDetail() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row p-3 mt-4 mb-4 gy-4">
        <h3 className="headingTitle">Simulated Trading &amp; Reference Fee Guide</h3>
        <p className="text-muted">
          All simulated trades on SuRushi incur <strong>₹0 actual brokerage</strong> and use virtual INR only. The reference points below explain standard Indian equity market charges for educational context.
        </p>

        <div className="col-12 col-md-6">
          <p className="text-muted fs-6 mt-3">Securities Transaction Tax (STT)</p>
          <p className="text-muted mt-1 font12">
            Statutory tax applied in real Indian equity markets on delivery transactions (buy &amp; sell) and on the sell leg of intraday/derivatives trades. Not deducted in SuRushi simulations.
          </p>

          <p className="text-muted fs-6 mt-3">Exchange Transaction Charges</p>
          <p className="text-muted mt-1 font12">
            Real exchanges (NSE/BSE) levy small turnover-based fees per transaction. SuRushi simulates order execution at clean market prices so learners can focus on entry/exit P&amp;L first.
          </p>

          <p className="text-muted fs-6 mt-3">Stamp Duty &amp; SEBI Turnover Fees</p>
          <p className="text-muted mt-1 font12">
            Government stamp duty and regulatory turnover fees apply in live brokerage accounts under the Indian Stamp Act and SEBI regulations.
          </p>
        </div>

        <div className="col-12 col-md-6">
          <p className="text-muted fs-6 mt-3">GST (Goods &amp; Services Tax)</p>
          <p className="text-muted mt-1 font12">
            In live Indian trading accounts, 18% GST applies to brokerage, SEBI charges, and exchange transaction fees.
          </p>

          <p className="text-muted fs-6 mt-3">DP (Depository Participant) Charges</p>
          <p className="text-muted mt-1 font12">
            Live demat sell deliveries incur per-scrip depository charges. In SuRushi&apos;s simulated ledger, 100% of your sale proceeds return to virtual available cash.
          </p>

          <p className="text-muted fs-6 mt-3">Educational Disclaimer</p>
          <p className="text-muted mt-1 font12">
            SuRushi is a simulated paper-trading application and does not execute real orders or collect brokerage, taxes, or statutory fees.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChargesDetail;
