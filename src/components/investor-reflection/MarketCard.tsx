import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import { NumericFormat } from "react-number-format";

interface MarketCardProps {
  title: string;
  closing: number;
  changeAmount: number;
  changePercent: number;
  gradient: string;
  className?: string;
  loading?: boolean;
}

const MarketCard: React.FC<MarketCardProps> = ({ title, closing, changeAmount, changePercent, className, loading = false }) => {
  // Conditional styles based on whether changeAmount is positive or negative
  const isPositive = changeAmount > 0;
  const cardBackground = isPositive
    ? "linear-gradient(114deg, rgba(224, 255, 221, 0.7) 0%, rgba(255, 255, 255, 0.7) 100%)"
    : "linear-gradient(114deg, rgba(255, 224, 218, 0.7) 0%, rgba(255, 255, 255, 0.7) 100%)";
  const capsuleTextColor = isPositive ? "#00B386" : "#EB5B3C";
  const capsuleBackground = isPositive ? "rgba(0, 179, 134, 0.10)" : "rgba(235, 91, 60, 0.10)";

  const GreenGraph = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="102" height="34" viewBox="0 0 102 34" fill="none">
      <g opacity="0.5">
        <path
          opacity="0.4"
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M101 1C101 1 94.5884 15 89.75 15C84.9116 15 85.2359 19 81 19C76.7641 19 78.155 5.25698 76 6.99509C72.3603 9.93068 71.6088 21.0112 68.5 19C65.3912 16.9888 62.4149 8.9888 61 11C59.5851 13.0112 60.9628 14 56 14C51.0372 14 51.4785 19.6543 49.75 23C48.0215 26.3457 41.7541 11 38.5 11C35.2459 11 29.9973 31 27.25 31C24.5027 31 24.528 29 22.25 29C19.972 29 19.2506 27 16 27C12.7494 27 10.9068 31.9975 8.5 31.9975C6.09315 31.9975 1 33 1 33H101V1Z"
          fill="url(#paint0_linear_1_110)"
        />
        <path
          d="M101 1C101 1 94.5884 15 89.75 15C84.9116 15 85.2359 19 81 19C76.7641 19 78.155 5.25698 76 6.99509C72.3603 9.93068 71.6088 21.0112 68.5 19C65.3912 16.9888 62.4149 8.9888 61 11C59.5851 13.0112 60.9628 14 56 14C51.0372 14 51.4785 19.6543 49.75 23C48.0215 26.3457 41.7541 11 38.5 11C35.2459 11 29.9973 31 27.25 31C24.5027 31 24.528 29 22.25 29C19.972 29 19.2506 27 16 27C12.7494 27 10.9068 31.9975 8.5 31.9975C6.09315 31.9975 1 33 1 33"
          stroke="#00B386"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <linearGradient id="paint0_linear_1_110" x1="100.787" y1="33" x2="100.787" y2="1.1362" gradientUnits="userSpaceOnUse">
          <stop stop-color="#8EE04E" stop-opacity="0.01" />
          <stop offset="1" stop-color="#8EE04E" />
        </linearGradient>
      </defs>
    </svg>
  );

  const RedGraph = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="102" height="35" viewBox="0 0 102 35" fill="none">
      <g opacity="0.5">
        <path
          opacity="0.4"
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M101 19.676C101 19.676 94.5884 15.9512 89.75 15.9512C84.9116 15.9512 85.2359 19.9374 81 19.9374C76.7641 19.9374 78.155 0.767896 76 2.5C72.3603 5.42544 71.6088 21.9416 68.5 19.9374C65.3912 17.9331 62.4149 9.96078 61 11.965C59.5851 13.9693 60.9628 14.9547 56 14.9547C51.0372 14.9547 51.4785 20.5894 49.75 23.9235C48.0215 27.2577 41.7541 11.965 38.5 11.965C35.2459 11.965 29.9973 31.8959 27.25 31.8959C24.5027 31.8959 24.528 29.9028 22.25 29.9028C19.972 29.9028 19.2506 27.9097 16 27.9097C12.7494 27.9097 10.9068 32.8899 8.5 32.8899C6.09315 32.8899 1 33.889 1 33.889H101V19.676Z"
          fill="url(#paint0_linear_403_360)"
        />
        <path
          d="M101 19.4391C101 19.4391 94.5884 15.453 89.75 15.453C84.9116 15.453 85.2359 19.4391 81 19.4391C76.7641 19.4391 78.155 0.26747 76 1.99957C72.3603 4.92502 71.6088 21.4434 68.5 19.4391C65.3912 17.4349 62.4149 9.46255 61 11.4668C59.5851 13.471 60.9628 14.4564 56 14.4564C51.0372 14.4564 51.4785 20.0912 49.75 23.4253C48.0215 26.7594 41.7541 11.4668 38.5 11.4668C35.2459 11.4668 29.9973 31.3977 27.25 31.3977C24.5027 31.3977 24.528 29.4046 22.25 29.4046C19.972 29.4046 19.2506 27.4115 16 27.4115C12.7494 27.4115 10.9068 32.3917 8.5 32.3917C6.09315 32.3917 1 33.3907 1 33.3907"
          stroke="#EB5B3C"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <linearGradient id="paint0_linear_403_360" x1="100.787" y1="33.889" x2="100.787" y2="2.13532" gradientUnits="userSpaceOnUse">
          <stop stop-color="#EB5B3C" stop-opacity="0.01" />
          <stop offset="1" stop-color="#EB5B3C" />
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <Card
      className={`${className}`}
      style={{
        background: cardBackground,
        border: "1px solid #FFF",
        padding: "1.25rem",
        minWidth: "19rem",
      }}
    >
      <Row className="g-0" style={{ rowGap: "0.75rem" }}>
        <Col xs={6} className="d-flex align-items-center">
          <h6 className="mb-0 fw-normal" style={{ fontSize: "1.125rem", color: "#0D0F17" }}>
            {title}
          </h6>
        </Col>
        <Col xs={6} className="d-flex align-items-center justify-content-end">
          {loading ? <Skeleton width="100px" height="34px" borderRadius="5px" /> : isPositive ? <GreenGraph /> : <RedGraph />}
        </Col>
        <Col xs={6} className="d-flex align-items-center mt-2">
          <h4 className="mb-0 fw-bold" style={{ fontSize: "1.125rem", color: "#0D0F17" }}>
            {loading ? (
              <Skeleton width="70%" height={30} borderRadius="30px" />
            ) : (
              <NumericFormat value={closing} displayType="text" thousandSeparator="," decimalScale={2} />
            )}
          </h4>
        </Col>
        <Col xs={6} className="d-flex align-items-center justify-content-end mt-2">
          {loading ? (
            <Skeleton width="50%" height={20} borderRadius="30px" />
          ) : (
            <div
              style={{
                fontSize: "0.875rem",
                padding: "5px 10px",
                color: capsuleTextColor,
                background: capsuleBackground,
              }}
              className="rounded-pill text-center fw-bold"
            >
              {/* Manually handle the sign instead of using prefix */}
              {changeAmount > 0 ? "+" : "-"}
              <NumericFormat value={Math.abs(changeAmount)} displayType="text" thousandSeparator="," decimalScale={2} /> (
              <NumericFormat value={Math.abs(changePercent)} displayType="text" thousandSeparator="," decimalScale={2} />
              %)
            </div>
          )}
        </Col>
      </Row>
    </Card>
  );
};

export default MarketCard;
