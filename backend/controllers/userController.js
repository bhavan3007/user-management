const db = require("../db");
const bcrypt = require("bcrypt");

exports.addUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      company_name,
      identification_number,
      address1,
      address2,
      address3,
      country,
      postal_code,
      contact1,
      contact2,
      fax,
      roc,
      licence_number,
      base_currency,
      capital,
    } = req.body;

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // insert into users table
    const userQuery =
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')";

    db.query(userQuery, [name, email, hashedPassword], (err, userResult) => {
      if (err) {

  console.error("User insert error:", err);

  if (err.code === "ER_DUP_ENTRY") {
    return res.status(400).json({
      message: "Email already exists"
    });
  }

  return res.status(500).json({
    message: "User insert failed"
  });
}

      const userId = userResult.insertId;

      // insert into userdetails
      const detailsQuery = `
        INSERT INTO userdetails (
          user_id,
          company_name,
          name,
          identification_number,
          address1,
          address2,
          address3,
          country,
          postal_code,
          contact1,
          contact2,
          fax,
          roc,
          licence_number,
          base_currency,
          capital
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.query(
        detailsQuery,
        [
          userId,
          company_name,
          name,
          identification_number,
          address1,
          address2,
          address3,
          country,
          postal_code,
          contact1,
          contact2,
          fax,
          roc,
          licence_number,
          base_currency,
          capital,
        ],
        (err, detailsResult) => {
         if (err) {
  console.error("User details insert error:", err);
  return res.status(500).json({ message: "User details insert failed" });
}

          res.json({
            message: "User created successfully",
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getUsers = (req, res) => {

  const query = `
  SELECT 
    u.id,
    u.name,
    u.email,
    d.company_name,
    d.identification_number,
    d.address1,
    d.address2,
    d.address3,
    d.country,
    d.postal_code,
    d.contact1,
    d.contact2,
    d.fax,
    d.roc,
    d.licence_number,
    d.base_currency,
    d.capital
  FROM users u
  LEFT JOIN userdetails d 
  ON u.id = d.user_id
  WHERE u.role = 'user'
  `;

  db.query(query, (err, results) => {

    if (err) {
      console.error("Fetch users error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json(results);

  });

};

exports.updateUser = async (req, res) => {

  const id = req.params.id;

  const {
    name,
    email,
    password,
    company_name,
    identification_number,
    address1,
    country,
    contact1,
    fax,
    roc,
    licence_number,
    base_currency,
    capital
  } = req.body;

  let hashedPassword = null;

  if (password && password !== "") {
    hashedPassword = await bcrypt.hash(password, 10);
  }

  const userQuery = hashedPassword
    ? "UPDATE users SET name=?, email=?, password=? WHERE id=?"
    : "UPDATE users SET name=?, email=? WHERE id=?";

  const userValues = hashedPassword
    ? [name, email, hashedPassword, id]
    : [name, email, id];

  db.query(userQuery, userValues, (err) => {

    if (err) return res.status(500).json(err);

    const detailsQuery = `
      UPDATE userdetails
      SET
      company_name=?,
      identification_number=?,
      address1=?,
      country=?,
      contact1=?,
      fax=?,
      roc=?,
      licence_number=?,
      base_currency=?,
      capital=?
      WHERE user_id=?
    `;

    db.query(
      detailsQuery,
      [
        company_name,
        identification_number,
        address1,
        country,
        contact1,
        fax,
        roc,
        licence_number,
        base_currency,
        capital,
        id
      ],
      (err) => {

        if (err) {
    console.error("Update user error:", err);
    return res.status(500).json({ message: "User update failed" });
  }

        res.json({ message: "User updated" });

      }
    );

  });

};

exports.deleteUser = (req, res) => {

  const id = req.params.id;

  db.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({ message: "User deleted" });

    }
  );

};

exports.getUserProfile = (req,res)=>{

const userId = req.user.id;

const query=`
SELECT 
u.name,
u.email,
d.company_name,
d.identification_number,
d.address1,
d.address2,
d.address3,
d.country,
d.postal_code,
d.contact1,
d.contact2,
d.fax,
d.roc,
d.licence_number,
d.base_currency,
d.capital
FROM users u
JOIN userdetails d ON u.id=d.user_id
WHERE u.id=?
`;

db.query(query,[userId],(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result[0]);

});

};

exports.updateUserAddress = (req, res) => {

  const userId = req.user.id;

  const {
    address1,
    address2,
    address3,
    postal_code
  } = req.body;

  const query = `
    UPDATE userdetails
    SET
      address1 = ?,
      address2 = ?,
      address3 = ?,
      postal_code = ?
    WHERE user_id = ?
  `;

  db.query(
    query,
    [address1, address2, address3, postal_code, userId],
    (err, result) => {

      if (err) {
        console.error("Address update error:", err);
        return res.status(500).json({
          message: "Failed to update address"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "User details not found"
        });
      }

      res.json({
        message: "Address updated successfully"
      });

    }
  );

};

exports.changePassword = async (req,res)=>{

const userId = req.user.id;

const { currentPassword, newPassword } = req.body;

db.query(
"SELECT password FROM users WHERE id=?",
[userId],
async (err,result)=>{

if(err) return res.status(500).json(err);

const user = result[0];

const match = await bcrypt.compare(
currentPassword,
user.password
);

if(!match){
return res.status(400).json({
message:"Current password incorrect"
});
}

const hashedPassword = await bcrypt.hash(newPassword,10);

db.query(
"UPDATE users SET password=? WHERE id=?",
[hashedPassword,userId],
(err)=>{

if(err) return res.status(500).json(err);

res.json({
message:"Password updated successfully"
});

}
);

}
);

};