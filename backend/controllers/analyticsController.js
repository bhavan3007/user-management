const db = require("../db");

exports.getAnalytics = (req, res) => {

  const analytics = {};

  // total users
  const totalUsersQuery = `
  SELECT COUNT(*) AS totalUsers 
  FROM users 
  WHERE role='user'
  `;

  db.query(totalUsersQuery, (err, result) => {

    if (err) return res.status(500).json(err);

    analytics.totalUsers = result[0].totalUsers;

    // total companies
    const companiesQuery = `
    SELECT COUNT(DISTINCT company_name) AS totalCompanies
    FROM userdetails
    `;

    db.query(companiesQuery, (err, result) => {

      if (err) return res.status(500).json(err);

      analytics.totalCompanies = result[0].totalCompanies;

      // users by country
      const countryQuery = `
      SELECT country, COUNT(*) as count
      FROM userdetails
      GROUP BY country
      `;

      db.query(countryQuery, (err, result) => {

        if (err) return res.status(500).json(err);

        analytics.countryData = result;

        // capital distribution
        const capitalQuery = `
        SELECT company_name, capital
        FROM userdetails
        ORDER BY capital DESC
        LIMIT 10
        `;

        db.query(capitalQuery, (err, result) => {

          if (err) return res.status(500).json(err);

          analytics.capitalData = result;

          // user growth
          const growthQuery = `
          SELECT 
          DATE_FORMAT(created_at,'%Y-%m') as month,
          COUNT(*) as users
          FROM users
          GROUP BY month
          ORDER BY month
          `;

          db.query(growthQuery, (err, result) => {

            if (err) return res.status(500).json(err);

            analytics.userGrowth = result;

            res.json(analytics);

          });

        });

      });

    });

  });

};