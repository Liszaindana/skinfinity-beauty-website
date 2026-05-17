import express from "express";

import {
  soal1_mostBoughtProduct,
  soal2_topCustomerByOrder,
  soal3_topCustomerByNominal,
  soal4_topCustomerByItem,
  soal5_top10Products,
  soal6_monthlyProfitCustomer,
  soal7_monthlySalesProduct,
  soal8_monthlyOrderCustomer,
  soal9_monthlyNominalCustomer,
  soal10_monthlyServiceCashier
} from "../controllers/databaseController.js";

const router = express.Router();

/* =======================
   SOAL 1 – 5 (SUBQUERY)
======================= */
router.get("/most-bought-product", soal1_mostBoughtProduct);
router.get("/top-customer-order", soal2_topCustomerByOrder);
router.get("/top-customer-nominal", soal3_topCustomerByNominal);
router.get("/top-customer-item", soal4_topCustomerByItem);
router.get("/top-10-products", soal5_top10Products);

/* =======================
   SOAL 6 – 10 (PIVOT)
======================= */
router.get("/monthly-profit-product", soal6_monthlyProfitCustomer);
router.get("/monthly-sales-product", soal7_monthlySalesProduct);
router.get("/monthly-order-customer",soal8_monthlyOrderCustomer);
router.get("/monthly-nominal-customer", soal9_monthlyNominalCustomer);
router.get("/monthly-service-cashier", soal10_monthlyServiceCashier);

export default router;