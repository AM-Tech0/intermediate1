import React,{useState} from 'react'
const Form = () => {
    const [form,setForm]=useState({firstName:"",lastName:"",email:"",isVisible:false,comments:"", mode:"",car:""});    
    function Fdata(event){ 
        event.preventDefault();
        const {name,type,value,checked}=event.target
        setForm(prevform =>{
            return {
                ...prevform,
                // her is check is that checkbox or  not
                [name]:type==="checkbox"?checked:value,
            }

        });
    }
    function submitHandler(event){
        event.preventDefault();
        console.log(form);
    }
  return (
    <div>
        <form onSubmit={submitHandler}>
            <div>
                <label>First Name: </label>
                <input type='text' onChange={Fdata} name="firstName" value={form.firstName}></input>
            </div>
            <div>
                <label>Last Name: </label>
                <input type='text' onChange={Fdata} name="lastName" value={form.lastName}></input>
            </div>
            <div>
                <label>
                    Email :
                </label>
                <input type="email" onChange={Fdata} name="email" value={form.email}></input>
            </div>
            {/* fieldset : It is used grouping the tags
            Legend : It si used to cations the tags in fieldset tags*/}
            <div>
                <input type="checkbox" onChange={Fdata} name="isVisible" id="isVisi" checked={form.isVisible}></input>
                <label htmlFor='isVisi'> Am I visible ?</label>
            </div>
            <div>
                <input type="radio" onChange={Fdata} name="mode" value="Online Mode" id="status" checked={form.mode==="Online Mode"}></input>
                <label htmlFor='status'>Online Mode</label>
            </div>
              <div>
                <input type="radio" onChange={Fdata} name="mode" value="Offline Mode" id="statu" checked={form.mode==="Offline Mode"}></input>
                <label htmlFor='statu'>Offline Mode</label>
            </div>
            <div>
                <label>Comments:</label>
                <textarea text="text"  onChange={Fdata} name="comments" value={form.comments} ></textarea>
            </div>
            <div>
                <label htmlFor='fav'>Tell me your Favourite Car </label>
                <select onChange={Fdata} name="car" id="fav" value={form.car}>
                    <option>Select</option>
                    <option value="Scorpio">Scorpio</option>
                    <option value="Defender">Defender</option>
                    <option value="Thar">Thar</option>
                    <option value="Alto">Alto</option>
                </select>
                
            </div>
            <div>
                {/* <input type="submit" value="Submit"></input> */}
                <button>Submit</button>
            </div>
        </form>
    </div>
  )
}
export default Form;