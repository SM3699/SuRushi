import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchFunds } from "../slices/FundsSlice";
import FundsModal from "./FundsModal";
// import "./FundsModal.css"

const Funds = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  const dispatch = useDispatch();

  const { funds, loading } = useSelector(
    (state) => state.funds
  );

  useEffect(() => {
    dispatch(fetchFunds());
  }, [dispatch]);

  if (loading) {
    return <h3>Loading...</h3>;
  }

  if (!funds) {
    return <h3>No Funds Found</h3>;
  }

  const availableMargin = funds.availableCash + funds.collateral;

  return (
    <>
      <div className="funds">

        <p>Instant, zero-cost fund transfers with UPI</p>

        <button className="btn btn-green" onClick={() => setShowAddModal(true)}>Add Funds</button>
        <button className="btn btn-blue" onClick={() => setShowWithdrawModal(true)}>Withdraw</button>

      </div>

      <div className="row">
        <div className="col">
          <span><p>Equity</p></span>
          <div className="table">

            <div className="data">
              <p>Available Margin</p>
              <p className="imp colored">₹{availableMargin.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Used Margin</p>
              <p className="imp">₹{funds.usedMargin.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Available Cash</p>
              <p className="imp">₹{funds.availableCash.toFixed(2)}</p>
            </div>

            <hr />

            <div className="data">
              <p>Opening Balance</p>
              <p>₹{funds.openingBalance.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Pay In</p>
              <p>₹{funds.payIn.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Pay Out</p>
              <p>₹{funds.payOut.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>SPAN</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Delivery Margin</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Exposure</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Options Premium</p>
              <p>₹0.00</p>
            </div>
            <hr />

            <div className="data">
              <p>Collateral (Liquid Funds)</p>
              <p>₹{funds.collateral.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Collateral (Equity)</p>
              <p>₹0.00</p>
            </div>

            <div className="data">
              <p>Total Collateral</p>
              <p>₹{funds.collateral.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div> */}
      </div>

      {showAddModal && (<FundsModal title="Add Funds" api="add" closeModal={() => setShowAddModal(false)} onSuccess={() => dispatch(fetchFunds())} />)}

      {showWithdrawModal && (<FundsModal title="Withdraw" api="withdraw" closeModal={() => setShowWithdrawModal(false)} onSuccess={() => dispatch(fetchFunds())} />)}
    </>
  );
};

export default Funds;