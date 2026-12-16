export default function WorkEntry({ workInfo, onChangeWork, onDeleteWork }){
    return (
        <div className="work-entry">
            <div className="entry-inputs">
                <label htmlFor={`jobPosition-${workInfo.id}`}>Position:</label>
                <input 
                    type="text"
                    id={`jobPosition-${workInfo.id}`}
                    placeholder="Sales Associate"
                    value={workInfo.position}
                    onChange={(event) =>
                        onChangeWork("position", event.target.value, workInfo.id)
                    }
                />
            </div>
            <div className="entry-inputs">
                <label htmlFor={`companyName-${workInfo.id}`}>Company Name:</label>
                <input 
                    type="text"
                    id={`companyName-${workInfo.id}`}
                    placeholder="Dunder Mifflin"
                    value={workInfo.companyName}
                    onChange={(event) =>
                        onChangeWork("companyName", event.target.value, workInfo.id)
                    }
                />
            </div>
            <div className="entry-inputs">
                <label htmlFor={`responsibilities-${workInfo.id}`}>Main Responsibilities:</label>
                <p>(Write each responsibility/duty on a new line)</p>
                <textarea 
                    rows="5"
                    id={`responsibilities-${workInfo.id}`}
                    placeholder={"Selling paper\nTrolling Dwight\nTalking to Pam"}
                    value={workInfo.responsibilities}
                    onChange={(event) =>
                        onChangeWork("responsibilities", event.target.value, workInfo.id)
                    }
                />
            </div>
            <div className="dates-div">
                <div>
                    <label htmlFor={`startDate-${workInfo.id}`}>Start Date:</label>
                    <input 
                        type="date"
                        id={`startDate-${workInfo.id}`}
                        value={workInfo.startDate}
                        onChange={(event) =>
                            onChangeWork("startDate", event.target.value, workInfo.id)
                        }
                    />
                </div>

                <div>
                    <label htmlFor={`endDate-${workInfo.id}`}>End Date:</label>
                    <input 
                        type="date"
                        id={`endDate-${workInfo.id}`}
                        value={workInfo.endDate}
                        onChange={(event) =>
                            onChangeWork("endDate", event.target.value, workInfo.id)
                        }
                    />
                </div>
            </div>

            <button 
                className="delete-button" 
                type="button"
                onClick={() => onDeleteWork(workInfo.id)}
            >
                Delete
            </button>
        </div>
    )
}