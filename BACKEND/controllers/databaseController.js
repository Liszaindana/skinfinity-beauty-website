import db from "../config/db.js";

/* =================================================
   SOAL 1
   Produk PALING banyak dibeli (tahun sebelumnya)
================================================= */
export const soal1_mostBoughtProduct = async (req, res) => {
  try {
    const query = `
      SELECT p.PRODUCT_NAME, SUM(od.QTY) AS total_qty
      FROM order_details od
      JOIN products p ON p.PRODUCT_ID = od.PRODUCT_ID
      JOIN orders o ON o.ORDER_ID = od.ORDER_ID
      WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
      GROUP BY p.PRODUCT_ID
      HAVING total_qty = (
        SELECT MAX(total_qty)
        FROM (
          SELECT SUM(od2.QTY) AS total_qty
          FROM order_details od2
          JOIN orders o2 ON o2.ORDER_ID = od2.ORDER_ID
          WHERE YEAR(o2.ORDER_DATE) = YEAR(CURDATE()) - 1
          GROUP BY od2.PRODUCT_ID
        ) x
      )
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 2
   Customer PALING banyak melakukan order
================================================= */
export const soal2_topCustomerByOrder = async (req, res) => {
  try {
    const query = `
      SELECT c.CUST_NAME AS customer_name, COUNT(o.ORDER_ID) AS total_order
      FROM orders o
      JOIN customers c ON c.CUST_ID = o.CUST_ID
      WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
      GROUP BY c.CUST_ID
      HAVING total_order = (
        SELECT MAX(total_order)
        FROM (
          SELECT COUNT(o2.ORDER_ID) AS total_order
          FROM orders o2
          WHERE YEAR(o2.ORDER_DATE) = YEAR(CURDATE()) - 1
          GROUP BY o2.CUST_ID
        ) x
      )
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 3
   Customer dengan nilai order PALING besar
================================================= */
export const soal3_topCustomerByNominal = async (req, res) => {
  try {
    const query = `
      SELECT c.CUST_NAME AS customer_name, SUM(od.QTY * od.PRICE) AS total_nominal
      FROM orders o
      JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
      JOIN customers c ON c.CUST_ID = o.CUST_ID
      WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
      GROUP BY c.CUST_ID
      HAVING total_nominal = (
        SELECT MAX(total_nominal)
        FROM (
          SELECT SUM(od2.QTY * od2.PRICE) AS total_nominal
          FROM orders o2
          JOIN order_details od2 ON od2.ORDER_ID = o2.ORDER_ID
          WHERE YEAR(o2.ORDER_DATE) = YEAR(CURDATE()) - 1
          GROUP BY o2.CUST_ID
        ) x
      )
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 4
   Customer dengan jumlah ITEM terbanyak
================================================= */
export const soal4_topCustomerByItem = async (req, res) => {
  try {
    const query = `
      SELECT c.CUST_NAME AS customer_name, SUM(od.QTY) AS total_item
      FROM orders o
      JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
      JOIN customers c ON c.CUST_ID = o.CUST_ID
      WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
      GROUP BY c.CUST_ID
      HAVING total_item = (
        SELECT MAX(total_item)
        FROM (
          SELECT SUM(od2.QTY) AS total_item
          FROM orders o2
          JOIN order_details od2 ON od2.ORDER_ID = o2.ORDER_ID
          WHERE YEAR(o2.ORDER_DATE) = YEAR(CURDATE()) - 1
          GROUP BY o2.CUST_ID
        ) x
      )
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 5
   10 Produk Terlaris
================================================= */
export const soal5_top10Products = async (req, res) => {
  try {
    const query = (`
      SELECT p.product_name, SUM(od.qty) AS total_terjual
      FROM products p
      NATURAL JOIN order_details od
      NATURAL JOIN orders o
      WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
      GROUP BY p.product_id, p.product_name
      ORDER BY total_terjual DESC
      LIMIT 10
    `);
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 6
   Profit penjualan bulanan per CUSTOMER (pivot)
================================================= */
export const soal6_monthlyProfitCustomer = async (req, res) => {
  try {
    const query = (`
      SELECT p.product_name,
        SUM(CASE WHEN MONTH(o.order_date)=1 THEN od.qty*od.price ELSE 0 END) AS Januari,
        SUM(CASE WHEN MONTH(o.order_date)=2 THEN od.qty*od.price ELSE 0 END) AS Februari,
        SUM(CASE WHEN MONTH(o.order_date)=3 THEN od.qty*od.price ELSE 0 END) AS Maret,
        SUM(CASE WHEN MONTH(o.order_date)=4 THEN od.qty*od.price ELSE 0 END) AS April,
        SUM(CASE WHEN MONTH(o.order_date)=5 THEN od.qty*od.price ELSE 0 END) AS Mei,
        SUM(CASE WHEN MONTH(o.order_date)=6 THEN od.qty*od.price ELSE 0 END) AS Juni,
        SUM(CASE WHEN MONTH(o.order_date)=7 THEN od.qty*od.price ELSE 0 END) AS Juli,
        SUM(CASE WHEN MONTH(o.order_date)=8 THEN od.qty*od.price ELSE 0 END) AS Agustus,
        SUM(CASE WHEN MONTH(o.order_date)=9 THEN od.qty*od.price ELSE 0 END) AS September,
        SUM(CASE WHEN MONTH(o.order_date)=10 THEN od.qty*od.price ELSE 0 END) AS Oktober,
        SUM(CASE WHEN MONTH(o.order_date)=11 THEN od.qty*od.price ELSE 0 END) AS November,
        SUM(CASE WHEN MONTH(o.order_date)=12 THEN od.qty*od.price ELSE 0 END) AS Desember
      FROM products p
      NATURAL JOIN order_details od
      NATURAL JOIN orders o
      WHERE YEAR(o.order_date)=YEAR(CURDATE())-1
      GROUP BY p.product_id, p.product_name
      ORDER BY p.product_name ASC;
    `);
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 7
   Jumlah penjualan bulanan per PRODUK (pivot)
================================================= */
export const soal7_monthlySalesProduct = async (req, res) => {
  try {
    const query = (`
      SELECT p.product_name,
        SUM(CASE WHEN MONTH(o.order_date)=1 THEN od.qty ELSE 0 END) AS Januari,
        SUM(CASE WHEN MONTH(o.order_date)=2 THEN od.qty ELSE 0 END) AS Februari,
        SUM(CASE WHEN MONTH(o.order_date)=3 THEN od.qty ELSE 0 END) AS Maret,
        SUM(CASE WHEN MONTH(o.order_date)=4 THEN od.qty ELSE 0 END) AS April,
        SUM(CASE WHEN MONTH(o.order_date)=5 THEN od.qty ELSE 0 END) AS Mei,
        SUM(CASE WHEN MONTH(o.order_date)=6 THEN od.qty ELSE 0 END) AS Juni,
        SUM(CASE WHEN MONTH(o.order_date)=7 THEN od.qty ELSE 0 END) AS Juli,
        SUM(CASE WHEN MONTH(o.order_date)=8 THEN od.qty ELSE 0 END) AS Agustus,
        SUM(CASE WHEN MONTH(o.order_date)=9 THEN od.qty ELSE 0 END) AS September,
        SUM(CASE WHEN MONTH(o.order_date)=10 THEN od.qty ELSE 0 END) AS Oktober,
        SUM(CASE WHEN MONTH(o.order_date)=11 THEN od.qty ELSE 0 END) AS November,
        SUM(CASE WHEN MONTH(o.order_date)=12 THEN od.qty ELSE 0 END) AS Desember
      FROM products p
      NATURAL JOIN order_details od
      NATURAL JOIN orders o
      WHERE YEAR(o.order_date)=YEAR(CURDATE())-1
      GROUP BY p.product_id, p.product_name
      ORDER BY p.product_name ASC;
    `);

    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 8
   Jumlah order bulanan per CUSTOMER (pivot)
================================================= */
export const soal8_monthlyOrderCustomer = async (req, res) => {
  try {
    const query = (`
      SELECT c.cust_name,
        SUM(CASE WHEN MONTH(o.order_date)=1 THEN 1 ELSE 0 END) AS Januari,
        SUM(CASE WHEN MONTH(o.order_date)=2 THEN 1 ELSE 0 END) AS Februari,
        SUM(CASE WHEN MONTH(o.order_date)=3 THEN 1 ELSE 0 END) AS Maret,
        SUM(CASE WHEN MONTH(o.order_date)=4 THEN 1 ELSE 0 END) AS April,
        SUM(CASE WHEN MONTH(o.order_date)=5 THEN 1 ELSE 0 END) AS Mei,
        SUM(CASE WHEN MONTH(o.order_date)=6 THEN 1 ELSE 0 END) AS Juni,
        SUM(CASE WHEN MONTH(o.order_date)=7 THEN 1 ELSE 0 END) AS Juli,
        SUM(CASE WHEN MONTH(o.order_date)=8 THEN 1 ELSE 0 END) AS Agustus,
        SUM(CASE WHEN MONTH(o.order_date)=9 THEN 1 ELSE 0 END) AS September,
        SUM(CASE WHEN MONTH(o.order_date)=10 THEN 1 ELSE 0 END) AS Oktober,
        SUM(CASE WHEN MONTH(o.order_date)=11 THEN 1 ELSE 0 END) AS November,
        SUM(CASE WHEN MONTH(o.order_date)=12 THEN 1 ELSE 0 END) AS Desember
      FROM customers c
      LEFT JOIN orders o ON c.cust_id=o.cust_id
      AND YEAR(o.order_date)=YEAR(CURDATE())-1
      GROUP BY c.cust_id, c.cust_name
      ORDER BY c.cust_name ASC;
    `);
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 9
   Total nominal order bulanan per CUSTOMER (pivot)
================================================= */
export const soal9_monthlyNominalCustomer = async (req, res) => {
  try {
    const query = `
      SELECT c.cust_name,
  SUM(CASE WHEN MONTH(o.order_date)=1 THEN od.qty*od.price ELSE 0 END) AS Januari,
  SUM(CASE WHEN MONTH(o.order_date)=2 THEN od.qty*od.price ELSE 0 END) AS Februari,
  SUM(CASE WHEN MONTH(o.order_date)=3 THEN od.qty*od.price ELSE 0 END) AS Maret,
  SUM(CASE WHEN MONTH(o.order_date)=4 THEN od.qty*od.price ELSE 0 END) AS April,
  SUM(CASE WHEN MONTH(o.order_date)=5 THEN od.qty*od.price ELSE 0 END) AS Mei,
  SUM(CASE WHEN MONTH(o.order_date)=6 THEN od.qty*od.price ELSE 0 END) AS Juni,
  SUM(CASE WHEN MONTH(o.order_date)=7 THEN od.qty*od.price ELSE 0 END) AS Juli,
  SUM(CASE WHEN MONTH(o.order_date)=8 THEN od.qty*od.price ELSE 0 END) AS Agustus,
  SUM(CASE WHEN MONTH(o.order_date)=9 THEN od.qty*od.price ELSE 0 END) AS September,
  SUM(CASE WHEN MONTH(o.order_date)=10 THEN od.qty*od.price ELSE 0 END) AS Oktober,
  SUM(CASE WHEN MONTH(o.order_date)=11 THEN od.qty*od.price ELSE 0 END) AS November,
  SUM(CASE WHEN MONTH(o.order_date)=12 THEN od.qty*od.price ELSE 0 END) AS Desember
    FROM customers c
    NATURAL JOIN orders o
    NATURAL JOIN order_details od
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY c.cust_id, c.cust_name
    ORDER BY c.cust_name ASC;

    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   SOAL 10
   Jumlah layanan bulanan per KASIR (pivot)
================================================= */
export const soal10_monthlyServiceCashier = async (req, res) => {
  try {
    const query = (`
      SELECT c.USERNAME AS kasir,
  SUM(CASE WHEN MONTH(o.order_date)=1 THEN 1 ELSE 0 END) AS Januari,
  SUM(CASE WHEN MONTH(o.order_date)=2 THEN 1 ELSE 0 END) AS Februari,
  SUM(CASE WHEN MONTH(o.order_date)=3 THEN 1 ELSE 0 END) AS Maret,
  SUM(CASE WHEN MONTH(o.order_date)=4 THEN 1 ELSE 0 END) AS April,
  SUM(CASE WHEN MONTH(o.order_date)=5 THEN 1 ELSE 0 END) AS Mei,
  SUM(CASE WHEN MONTH(o.order_date)=6 THEN 1 ELSE 0 END) AS Juni,
  SUM(CASE WHEN MONTH(o.order_date)=7 THEN 1 ELSE 0 END) AS Juli,
  SUM(CASE WHEN MONTH(o.order_date)=8 THEN 1 ELSE 0 END) AS Agustus,
  SUM(CASE WHEN MONTH(o.order_date)=9 THEN 1 ELSE 0 END) AS September,
  SUM(CASE WHEN MONTH(o.order_date)=10 THEN 1 ELSE 0 END) AS Oktober,
  SUM(CASE WHEN MONTH(o.order_date)=11 THEN 1 ELSE 0 END) AS November,
  SUM(CASE WHEN MONTH(o.order_date)=12 THEN 1 ELSE 0 END) AS Desember
FROM cashiers c
JOIN orders o ON c.USER_ID = o.USER_ID
WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
GROUP BY c.USER_ID, c.USERNAME
ORDER BY c.USERNAME ASC;


    `);
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};