import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";


export default function Dashboard() {


  const navigate = useNavigate();


  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState("");

  const [category, setCategory] = useState("Food");


  const [income, setIncome] = useState(0);

  const [search, setSearch] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");



  const user = JSON.parse(localStorage.getItem("user"));





  // FETCH EXPENSES

  const fetchExpenses = async () => {


    try {


      if (!user?._id) return;


      const res = await axios.get(

        `http://localhost:5000/api/expenses/${user._id}`

      );


      setExpenses(res.data);



    } catch (error) {

      console.log("Fetch Error", error);

    }


  };





  // LOAD USER INCOME


  useEffect(() => {


    fetchExpenses();


    if (user) {

      setIncome(user.income || 0);

    }


  }, []);








  // ADD EXPENSE


  const addExpense = async (e) => {


    e.preventDefault();



    if (!title || !amount) {

      alert("Please fill all fields");

      return;

    }




    try {


      await axios.post(

        "http://localhost:5000/api/expenses",

        {

          title,

          amount: Number(amount),

          category,

          date: new Date(),

          userId: user._id

        }


      );



      setTitle("");

      setAmount("");

      setCategory("Food");



      fetchExpenses();



    } catch (error) {

      console.log(error);

    }


  };







  // DELETE EXPENSE


  const deleteExpense = async (id) => {


    try {


      await axios.delete(

        `http://localhost:5000/api/expenses/${id}`

      );



      fetchExpenses();



    } catch (error) {

      console.log(error);

    }


  };
  // EDIT EXPENSE
  const editExpense = (expense) => {

    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);

    setEditId(expense._id);
    setIsEditing(true);

  };


  // UPDATE EXPENSE
  const updateExpense = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        `http://localhost:5000/api/expenses/${editId}`,

        {
          title,
          amount: Number(amount),
          category,
          date: new Date()
        }

      );

      setTitle("");
      setAmount("");
      setCategory("Food");

      setEditId(null);
      setIsEditing(false);

      fetchExpenses();

    } catch (error) {

      console.log(error);

    }

  };








  // UPDATE INCOME


  const updateIncome = async () => {


    try {


      const res = await axios.put(


        `http://localhost:5000/api/users/income/${user._id}`,

        {

          income: Number(income)

        }


      );



      localStorage.setItem(

        "user",

        JSON.stringify(res.data)

      );



      alert("Income Updated");



    } catch (error) {

      console.log(error);

    }


  };
  //chage password
  const changePassword = async () => {

    try {

      await axios.put(

        `http://localhost:5000/api/users/change-password/${user._id}`,

        {
          oldPassword,
          newPassword
        }

      );

      alert("Password Changed Successfully");

      setOldPassword("");
      setNewPassword("");

    } catch (err) {

      alert(err.response?.data?.message || "Error");

    }

  };








  // LOGOUT


  const logout = () => {


    localStorage.clear();

    navigate("/login");


  };









  // CALCULATION



  const totalExpense = expenses.reduce(

    (sum, item) =>

      sum + Number(item.amount || 0),

    0

  );



  const balance = Number(income) - totalExpense;



  const savings = balance;









  // SEARCH


  const filteredExpenses = expenses.filter((item) =>

    item.title

      .toLowerCase()

      .includes(search.toLowerCase())


  );








  return (


    <div className="dashboard">





      <div className="header">


        <h1>
          💰 Expense Tracker
        </h1>



        <div className="user-box">

          <span>
            👤 Welcome {user?.firstName || "User"}
          </span>
          <button
            onClick={() => setShowPassword(!showPassword)}
            style={{
              background: "#0984e3",
              marginRight: "10px"
            }}
          >
            🔒 Change Password
          </button>

          <button onClick={logout}>
            Logout
          </button>





        </div>


      </div>









      <div className="cards">





        <div className="card">

          <h3>
            💰 Balance
          </h3>


          <p>
            ₹{balance}
          </p>


        </div>







        <div className="card">


          <h3>
            📈 Income
          </h3>



          <p>
            ₹{income}
          </p>



          <input

            type="number"

            placeholder="Enter Income"

            value={income}

            onChange={(e) => setIncome(e.target.value)}

          />



          <button onClick={updateIncome}>

            Save Income

          </button>


        </div>






        <div className="card">


          <h3>
            📉 Expense
          </h3>


          <p>
            ₹{totalExpense}
          </p>


        </div>







        <div className="card">


          <h3>
            🏦 Savings
          </h3>


          <p>
            ₹{savings}
          </p>


        </div>





      </div>
      {showPassword && (

        <div className="password-modal">

          <div className="password-box">

            <h3>🔒 Change Password</h3>

            <input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button onClick={changePassword}>
              Save Password
            </button>

            <button
              onClick={() => setShowPassword(false)}
              style={{
                background: "#ff4757",
                marginTop: "10px"
              }}
            >
              Close
            </button>

          </div>

        </div>

      )}






      <form

        className="expense-form"

        onSubmit={isEditing ? updateExpense : addExpense}

      >



        <input

          type="text"

          placeholder="Expense Title"

          value={title}

          onChange={(e) => setTitle(e.target.value)}


        />




        <input

          type="number"

          placeholder="Amount"

          value={amount}

          onChange={(e) => setAmount(e.target.value)}


        />






        <select

          value={category}

          onChange={(e) => setCategory(e.target.value)}

        >


          <option>Food</option>

          <option>Travel</option>

          <option>Shopping</option>

          <option>Bills</option>

          <option>Education</option>

          <option>Other</option>


        </select>






        <button type="submit">

          {
            isEditing
              ? "✔ Update Expense"
              : "+ Add Expense"
          }

        </button>



      </form>









      <div className="search-box">


        <input

          placeholder="🔍 Search Expense"

          value={search}

          onChange={(e) => setSearch(e.target.value)}

        />


      </div>









      <div className="expense-list">


        <h2>
          Expense History
        </h2>




        <div className="history-head">

          <span>Date</span>

          <span>Title</span>

          <span>Category</span>

          <span>Amount</span>

          <span>Action</span>


        </div>







        {

          filteredExpenses.length === 0 ?


            <p>
              ✨ No Transactions Found
            </p>



            :

            filteredExpenses.map((expense) => (



              <div

                className="expense-item"

                key={expense._id}

              >



                <span>

                  📅

                  {

                    new Date(

                      expense.date || expense.createdAt

                    )

                      .toLocaleDateString()

                  }


                </span>





                <span>

                  {expense.title}

                </span>





                <span>

                  {expense.category || "Other"}

                </span>





                <span>

                  ₹{expense.amount}

                </span>


                <div style={{ display: "flex", gap: "10px" }}>

                  <button
                    onClick={() => editExpense(expense)}
                    style={{
                      background: "#00b894",
                      color: "white",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                  >
                    ✏ Edit
                  </button>

                  <button
                    onClick={() => deleteExpense(expense._id)}
                    style={{
                      background: "#ff4757",
                      color: "white",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                  >
                    🗑 Delete
                  </button>

                </div>








              </div>



            ))


        }



      </div>





    </div>


  );


}