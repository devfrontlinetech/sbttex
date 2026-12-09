
import "../../../assets/css/page/all-product.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/* ================= BED LINEN IMAGES ================= */
import bed1 from "../../../assets/img/bed/bed-sheet-1.jpg";
import pillow1 from "../../../assets/img/bed/pillow-1.jpg";
import duvet1 from "../../../assets/img/bed/duvet-1.jpg";
import blanket1 from "../../../assets/img/bed/blanket-1.jpg";

/* ================= BATH LINEN IMAGES ================= */
import towel2 from "../../../assets/img/bath/towel-2.jpg";
import mat6 from "../../../assets/img/bath/mat-6.jpg";
import robe6 from "../../../assets/img/bath/robe-6.jpg";
import beach2 from "../../../assets/img/bath/beach-towel-2.jpg";

/* ================= KITCHEN LINEN IMAGES ================= */
import towel1 from "../../../assets/img/kitchen/kitchen-towel-1.jpg";
import table1 from "../../../assets/img/kitchen/tablecloth-1.jpg";
import napkin1 from "../../../assets/img/kitchen/napkin-1.jpg";
import dish1 from "../../../assets/img/kitchen/dish-towel-1.jpg";

/* ================= LIVING HALL IMAGES ================= */
import sofa1 from "../../../assets/img/landing/sofa-1.jpg";
import chair1 from "../../../assets/img/landing/chair-1.jpg";
import doorMat1 from "../../../assets/img/landing/doormat-1.jpg";
import curtain1 from "../../../assets/img/landing/curtain-1.jpg";

/* ================= ALL PRODUCTS DATA ================= */

const allProductsData = [
  {
    key: "livingHall",
    number: "01",
    items: [
      { key: "sofaCloth", img: sofa1, link: "/sofa-cloth" },
      { key: "chairCloth", img: chair1, link: "/chair-cloth" },
      { key: "doorMats", img: doorMat1, link: "/door-mat" },
      { key: "curtains", img: curtain1, link: "/curtains" },
    ],
  },
  {
    key: "kitchenLinen",
    number: "02",
    items: [
      { key: "kitchenTowels", img: towel1, link: "/kitchen-towel" },
      { key: "tableCloth", img: table1, link: "/table-cloth" },
      { key: "napkins", img: napkin1, link: "/napkin" },
      { key: "dishTowels", img: dish1, link: "/dish-towel" },
    ],
  },
  {
    key: "bedLinen",
    number: "03",
    items: [
      { key: "bedSheets", img: bed1, link: "/bed-sheets" },
      { key: "pillowCovers", img: pillow1, link: "/pillow-covers" },
      { key: "duvets", img: duvet1, link: "/duvets" },
      { key: "blankets", img: blanket1, link: "/blankets" },
    ],
  },
  {
    key: "bathLinen",
    number: "04",
    items: [
      { key: "bathTowels", img: towel2, link: "/bath-towel" },
      { key: "bathMats", img: mat6, link: "/bath-mats" },
      { key: "bathRobes", img: robe6, link: "/bath-robes" },
      { key: "beachTowels", img: beach2, link: "/beach-towel" },
    ],
  },
];

const AllProducts = () => {
  const { t } = useTranslation();

  const tr = (key, fallback) =>
    t(key, { defaultValue: fallback });

  return (
    <div className="all-products-page">
      {allProductsData.map((group) => (
        <section
          key={group.number}
          className="all-products-main-section"
        >
          {/* CATEGORY HEADING */}
          <div className="all-products-heading">
            <span className="all-products-number">
              {tr("allProducts.collection", "COLLECTION")} {group.number}
            </span>

            <h2 className="all-products-main-title">
              {tr(
                `allProducts.categories.${group.key}.title`,
                group.key
              )}
            </h2>

            <span className="all-products-subtitle">
              {tr(
                `allProducts.categories.${group.key}.subtitle`,
                ""
              )}
            </span>

            <p className="section-category">
              {tr(
                `allProducts.categories.${group.key}.description`,
                ""
              )}
            </p>
          </div>

          {/* PRODUCT CARDS */}
          <div className="all-products-section">
            <div className="all-products-grid">
              {group.items.map((item, idx) => {
                const productName = tr(
                  `allProducts.products.${item.key}`,
                  item.key
                );

                return (
                  <Link
                    key={item.link}
                    to={item.link}
                    className="all-products-card"
                    aria-label={`${tr(
                      "allProducts.explore",
                      "Explore"
                    )} ${productName}`}
                  >
                    <div className="all-products-image-wrap">
                      <img
                        src={item.img}
                        alt={productName}
                        loading="lazy"
                      />

                      <span className="product-card-number">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="card-overlay">
                        <span className="view-btn">
                          {tr(
                            "allProducts.exploreCollection",
                            "Explore Collection"
                          )}
                          <span className="view-arrow">↗</span>
                        </span>
                      </div>
                    </div>

                    <div className="product-card-info">
                      <h3>{productName}</h3>

                      <span className="product-card-link">
                        {tr(
                          "allProducts.discoverMore",
                          "Discover More"
                        )}
                        <span>→</span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default AllProducts;
