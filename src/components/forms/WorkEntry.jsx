export default function WorkEntry({ workInfo, onChangeWork, onDeleteWork }){
    return (
        <div className="work-entry">
            <div className="entry-inputs">
                <label htmlFor="jobPosition">Position:</label>
                <input 
                    type="text"
                    id="jobPosition"
                    placeholder="Sales Associate"
                    value={workInfo.position}
                    onChange={(event) =>
                        onChangeWork("position", event.target.value, workInfo.id)
                    }
                />
            </div>
            <div className="entry-inputs">
                <label htmlFor="companyName">Company Name:</label>
                <input 
                    type="text"
                    id="companyName"
                    placeholder="Dunder Mifflin"
                    value={workInfo.companyName}
                    onChange={(event) =>
                        onChangeWork("companyName", event.target.value, workInfo.id)
                    }
                />
            </div>
            <div className="entry-inputs">
                <label htmlFor="responsibilities">Main Responsibilities:</label>
                <textarea 
                    rows="5"
                    id="responsibilities"
                    placeholder="Selling paper, trolling Dwight, talking to Pam"
                    value={workInfo.responsibilities}
                    onChange={(event) =>
                        onChangeWork("responsibilities", event.target.value, workInfo.id)
                    }
                />
            </div>
            <div className="dates-div">
                <div>
                    <label htmlFor="startDate">Start Date:</label>
                    <input 
                        type="date"
                        id="startDate"
                        value={workInfo.startDate}
                        onChange={(event) =>
                            onChangeWork("startDate", event.target.value, workInfo.id)
                        }
                    />
                </div>

                <div>
                    <label htmlFor="endDate">End Date:</label>
                    <input 
                        type="date"
                        id="endDate"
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