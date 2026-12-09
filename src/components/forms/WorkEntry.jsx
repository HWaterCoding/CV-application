export default function WorkEntry({ workInfo, onChangeWorkInfo, onDelete }){
    return (
        <div className="work-entry">
            <form>
                <div>
                    <label htmlFor="jobPosition">Position:</label>
                    <input 
                        type="text"
                        id="jobPosition"
                        value={workInfo.position}
                        onChange={(event) =>
                            onChangeWorkInfo("position", event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="companyName">Company Name:</label>
                    <input 
                        type="text"
                        id="companyName"
                        value={workInfo.companyName}
                        onChange={(event) =>
                            onChangeWorkInfo("companyName", event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="responsibilities">Main Responsibilities:</label>
                    <input 
                        type="text"
                        id="responsibilities"
                        value={workInfo.responsibilities}
                        onChange={(event) =>
                            onChangeWorkInfo("responsibilities", event.target.value)
                        }
                    />
                </div>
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

                <button 
                    type="button"
                    onClick={onDelete}    
                >
                    Delete
                </button>
            </form>
        </div>
    )
}