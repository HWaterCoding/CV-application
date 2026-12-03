export default function WorkEntry({  }){
    return (
        <div className="work-entry">
            <form>
                <div>
                    <label htmlFor="">Position:</label>
                    <input type="text" />
                </div>
                <div>
                    <label htmlFor="">Company Name:</label>
                    <input type="text" />
                </div>
                <div>
                    <label htmlFor="">Main Responsibilities:</label>
                    <input type="text" />
                </div>
                <div>
                    <label htmlFor="">Start Date:</label>
                    <input type="date" />
                </div>
                <div>
                    <label htmlFor="">End Date:</label>
                    <input type="date" />
                </div>

                <button type="button">Delete</button>
            </form>
        </div>
    )
}