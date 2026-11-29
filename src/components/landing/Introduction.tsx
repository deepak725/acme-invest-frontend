const Introduction = () => {
  const introCardList = [
    {
      No: 1,
      title: "Avoiding Costly Mistakes",
      description: "Are cognitive biases clouding your judgement? Learn to neutralise emotional triggers before they derail your strategy.",
    },
    {
      No: 2,
      title: "Achieving Long-Term Goals",
      description: "Market's volatility is a test of nerves! Build the psychological resilience to stay focused on your long-term goals.",
    },
    {
      No: 3,
      title: "Gaining a Competitive Edge",
      description: "Master the psychological dimensions of investing to outperform those driven by raw data or impulsive decisions.",
    },
    {
      No: 4,
      title: "Enhancing Self-Awareness",
      description: "Understand the psychological forces shaping your decisions. Uncover your strengths and blind spots for personal growth in investing and beyond.",
    },
  ];

  return (
    <section className="section-bg padding-tb">
      <div className="container">
        <div className="section-header">
          <div className="row p-2 w-100 g-4">
            <div className="col-12 mx-auto col-xl-10 col-md-12">
              <h2 className="py-2 text-center h2" style={{ fontWeight: 700 }} data-aos="fade-up">
                Why Understanding Behaviour and Psychology is Crucial for Investors?
              </h2>
            </div>
          </div>
        </div>
        <div className="section-wrapper row row-cols-1 row-cols-md-2 row-cols-xl-2">
          {introCardList.map((res, i) => {
            return (
              <div key={i} className="mb-4 d-flex justify-content-center" style={{ cursor: "pointer" }} data-aos="fade-up" data-aos-delay={i * 100} data-aos-duration="800">
                <div className="intro-card border d-flex flex-column align-items-center p-4 w-100" style={{ borderRadius: "20px" }}>
                  <h4 className="text-center border d-flex justify-content-center rounded-circle p-2" style={{ width: "60px", height: "60px", background: "#D4DFFF", color: "#2851CE", alignItems: "center" }}>
                    {res.No}
                  </h4>
                  <h4 className="pt-3 pb-1 text-center">{res.title}</h4>
                  <p className="text-center">{res.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Introduction;
