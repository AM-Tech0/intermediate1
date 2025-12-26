import React, { useState } from "react";
const Form = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    address: "",
    city: "",
    state: "",
    post: "",
    comments: false,
    candidates: false,
    offers: false,
    not: "",
  });
  function changeHandler(event) {
    const { name, type, checked, value } = event.target;
    // Validation for zip code - max 6 characters
    if (name === "post" && value.length > 6) {
      return;
    }
    setForm((prevform) => {
      return {
        ...prevform,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  }
  function submit(event) {
    event.preventDefault();
    console.log(form);
  }
  return (
    <div className="w-full h-full">
      <h1 className="text-center text-3xl font-bold my-2">Introduction Form</h1>
      <form
        onSubmit={submit}
        className="flex flex-col items-center gap-2 w-full "
      >
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="first" className="font-semibold">
            First Name
          </label>
          <input
            type="text"
            onChange={changeHandler}
            value={form.firstName}
            name="firstName"
            placeholder="Write Your first name"
            id="first"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="last" className="font-semibold">
            Last Name
          </label>
          <input
            type="text"
            onChange={changeHandler}
            value={form.lastName}
            name="lastName"
            placeholder="Write Your last name"
            id="last"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="emailid" className="font-semibold">
            Email Id
          </label>
          <input
            type="email"
            onChange={changeHandler}
            value={form.email}
            name="email"
            placeholder="Write Your email id"
            id="emailid"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="count" className="font-semibold">
            Country
          </label>
          <select
            name="country"
            onChange={changeHandler}
            value={form.country}
            id="count"
            className="
      w-full p-2 rounded-lg border border-sky-500
      bg-white text-gray-700 focus:outline-sky-600
      cursor-pointer shadow-sm
    "
          >
            <option>Select</option>
            <option value="India">India</option>
            <option value="Russia">Russia</option>
            <option value="Japan">Japan</option>
            <option value="South Africa">South Africa</option>
            <option value="Indonesia">Indonesia</option>
          </select>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="add" className="font-semibold">
            Address
          </label>
          <input
            type="text"
            onChange={changeHandler}
            value={form.address}
            name="address"
            placeholder="Write Your address"
            id="add"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="cit" className="font-semibold">
            City
          </label>
          <input
            type="text"
            onChange={changeHandler}
            value={form.city}
            name="city"
            placeholder="Write Your city Name"
            id="cit"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="stat" className="font-semibold">
            State
          </label>
          <input
            type="text"
            onChange={changeHandler}
            value={form.state}
            name="state"
            placeholder="Write Your state"
            id="stat"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2">
          <label htmlFor="zip" className="font-semibold">
            Zip/Postal Code
          </label>
          <input
            type="text"
            onChange={changeHandler}
            value={form.post}
            name="post"
            placeholder="Write Your postal code"
            id="zip"
            className="border-sky-500 w-full h-full focus:outline-sky-700 border rounded p-1"
          ></input>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-300">
          <label className="font-bold mb-2">By Email</label>
          <div className="flex gap-3 justify-start p-3 place-items-baseline hover:bg-blue-100 transition duration-300 border border-transparent hover:border-blue-300 rounded-md ">
            <input
              type="checkbox"
              onChange={changeHandler}
              name="comments"
              checked={form.comments}
              className="w-4 h-4 cursor-pointer"
              id="co"
            ></input>
            <div  >
              <label htmlFor="co" className="font-semibold cursor-pointer">Comments</label>
              <br></br>
              <label htmlFor="co" className="text-slate-500 cursor-pointer">
                Get notified when someone post a comment on a posting.
              </label>
            </div>
          </div>
          <div className="w-full flex gap-3 justify-start px-3 place-items-baseline hover:bg-blue-100 transition duration-300 border border-transparent hover:border-blue-300 rounded-md ">
            <input
              type="checkbox"
              onChange={changeHandler}
              name="candidates"
              checked={form.candidates}
              className="w-4 h-4"
              id="can"
            ></input>
            <div>
              <label htmlFor="can" className="font-semibold cursor-pointer">Candidates</label>
              <br></br>
              <label htmlFor="can" className="text-slate-500 cursor-pointer">
                Get notified when a candidate appiles for job.
              </label>
            </div>
          </div>
          <div className="flex gap-3 justify-start p-3 place-items-baseline hover:bg-blue-100 transition duration-300 border border-transparent hover:border-blue-300 rounded-md ">
            <input
              type="checkbox"
              onChange={changeHandler}
              name="offers"
              checked={form.offers}
              className="w-4 h-4"
              id="off"
            ></input>
            <div>
              <label htmlFor="off" className="font-semibold cursor-pointer">Offers</label>
              <br></br>
              <label htmlFor="off" className="text-slate-500 cursor-pointer">
                Get notified when a candidate accepts or rejects an offer.
              </label>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start w-[70%] gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-lg border border-blue-200">
          <div>
            <label className="font-bold text-lg text-gray-800">
              Push Notifications
            </label>
            <p className="text-slate-600 text-sm mt-1">
              These are delivered via SMS to your mobile phone.
            </p>
          </div>
          <div className="w-full space-y-3">
            <div className="flex gap-3 items-center p-3 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer border border-transparent hover:border-blue-300">
              <input
                id="nofi1"
                type="radio"
                onChange={changeHandler}
                name="not"
                value="Everything"
                checked={form.not === "Everything"}
                className="w-5 h-5 text-blue-600 cursor-pointer"
              ></input>
              <label
                htmlFor="nofi1"
                className="font-semibold text-gray-700 cursor-pointer"
              >
                Everything
              </label>
            </div>
            <div className="flex gap-3 items-center p-3 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer border border-transparent hover:border-blue-300">
              <input
                id="nofi2"
                type="radio"
                onChange={changeHandler}
                name="not"
                value="Same as email"
                checked={form.not === "Same as email"}
                className="w-5 h-5 text-blue-600 cursor-pointer"
              ></input>
              <label
                htmlFor="nofi2"
                className="font-semibold text-gray-700 cursor-pointer"
              >
                Same as email
              </label>
            </div>
            <div className="flex gap-3 items-center p-3 rounded-md hover:bg-blue-100 transition duration-200 cursor-pointer border border-transparent hover:border-blue-300">
              <input
                id="nofi3"
                type="radio"
                onChange={changeHandler}
                name="not"
                value="No push notifications"
                checked={form.not === "No push notifications"}
                className="w-5 h-5 text-blue-600 cursor-pointer"
              ></input>
              <label
                htmlFor="nofi3"
                className="font-semibold text-gray-700 cursor-pointer"
              >
                No push notifications
              </label>
            </div>
          </div>
        </div>
        <button className=" bg-blue-600 text-white px-4 py-2 rounded-lg scale-90 hover:scale-110 transition duration-300">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
