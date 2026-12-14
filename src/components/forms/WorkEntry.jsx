export default function WorkEntry({ workInfo, onChangeWorkInfo, onDelete }){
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
                        onChangeWorkInfo("position", event.target.value)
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
                        onChangeWorkInfo("companyName", event.target.value)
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
                        onChangeWorkInfo("responsibilities", event.target.value)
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
                            onChangeWorkInfo("startDate", event.target.value)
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
                            onChangeWorkInfo("endDate", event.target.value)
                        }
                    />
                </div>
            </div>

            <button 
                type="button"
                onClick={onDelete}
                className="delete-button" 
            >
                Delete
            </button>
        </div>
    )
}