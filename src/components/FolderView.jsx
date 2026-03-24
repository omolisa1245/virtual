import React from 'react'

const FolderView = ({ tree }) => {
    return (
        <div>
            <div className="ml-2">
                {Object.entries(tree).map(([key, value]) =>
                    typeof value === "object" && !value.file ? (
                        <div key={key}>
                            <div className="font-semibold">📁 {key}</div>
                            <FolderView tree={value} />
                        </div>
                    ) : (
                        <div
                            key={key}
                            className="p-1 text-xs truncate hover:bg-gray-800 cursor-pointer"
                            onClick={() => console.log("Load file:", value)}
                        >
                            🎵 {key}
                        </div>
                    )
                )}
            </div>
        </div>
    )
}

export default FolderView