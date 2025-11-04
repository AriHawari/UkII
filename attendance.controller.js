const { userList } = require("./user.controller")


let attendanceList = [
    { attendance_id: 1, user_id: 1, date: new Date("2025-10-14"), time: "08:01:12", status: "hadir" },
    { attendance_id: 2, user_id: 2, date: new Date("2025-10-14"), time: "08:10:33", status: "hadir" },
    { attendance_id: 3, user_id: 3, date: new Date("2025-10-14"), time: "—", status: "sakit" },
    { attendance_id: 4, user_id: 4, date: new Date("2025-10-14"), time: "—", status: "alpa" },
    { attendance_id: 5, user_id: 1, date: new Date("2025-10-15"), time: "08:00:25", status: "hadir" },
    { attendance_id: 6, user_id: 2, date: new Date("2025-10-15"), time: "08:02:58", status: "hadir" },
    { attendance_id: 7, user_id: 3, date: new Date("2025-10-15"), time: "08:15:49", status: "hadir" },
    { attendance_id: 8, user_id: 4, date: new Date("2025-10-15"), time: "—", status: "izin" },
    { attendance_id: 9, user_id: 1, date: new Date("2025-10-16"), time: "08:03:41", status: "hadir" },
    { attendance_id: 10, user_id: 2, date: new Date("2025-10-16"), time: "—", status: "sakit" },
    { attendance_id: 11, user_id: 3, date: new Date("2025-10-16"), time: "—", status: "alpa" },
    { attendance_id: 12, user_id: 4, date: new Date("2025-10-16"), time: "08:05:09", status: "hadir" },
    { attendance_id: 13, user_id: 5, date: new Date("2025-10-17"), time: "08:06:22", status: "hadir" },
    { attendance_id: 14, user_id: 6, date: new Date("2025-10-17"), time: "08:10:10", status: "hadir" },
    { attendance_id: 15, user_id: 7, date: new Date("2025-10-17"), time: "—", status: "izin" },
    { attendance_id: 16, user_id: 8, date: new Date("2025-10-17"), time: "—", status: "sakit" },
    { attendance_id: 17, user_id: 9, date: new Date("2025-10-17"), time: "08:12:20", status: "hadir" },
    { attendance_id: 18, user_id: 10, date: new Date("2025-10-17"), time: "08:03:55", status: "hadir" },
    { attendance_id: 19, user_id: 1, date: new Date("2025-10-18"), time: "08:07:03", status: "hadir" },
    { attendance_id: 20, user_id: 2, date: new Date("2025-10-18"), time: "08:05:08", status: "hadir" },
];


function getAllAttendance(request, response) {
    return response.json({
        status: "success",
        message: "Attendances have been loaded",
        data: attendanceList,
    })
}


function getAttendances(request, response) {
    let userID = Number(request.params.id)
    let attendances = []

    attendanceList.forEach(a => {
        if (a.user_id === userID) {
            attendances.push(a)
        }
    })

    return response.json({
        status: "success",
        message: "Attendances have been loaded",
        data: attendances
    })
}

function addAttendance(request, response) {
    let newData = {
        attendance_id: attendanceList.length + 1,
        user_id: Number(request.body.user_id),
        date: new Date(request.body.date),
        time: request.body.time,
        status: request.body.status
    }

    if(newData) {
        attendanceList.push(newData)
    }

    return response.json({
        status: "success",
        message: "attendance have been added",
        data: newData
    })
}

function getSummary(request, response) {
    let userID = Number(request.params.id)
    let attendance_summary = {
        hadir: 0,
        izin: 0,
        sakit: 0,
        alpa: 0
    }

    attendanceList.forEach(a => {
        if (a.user_id === userID) {
            switch (a.status) {
                case "hadir":
                    attendance_summary.hadir++
                    break
                case "izin":
                    attendance_summary.izin++
                    break
                case "sakit":
                    attendance_summary.sakit++
                    break
                case "alpa":
                    attendance_summary.alpa++
                    break
            }
        }
    })

    return response.json({
        status: "success",
        message: "Summary has been generated",
        data: {
            user_id: userID,
            month: "10-2025",
            attendance_summary: attendance_summary
        }
    })
}


function getAnalysis(request, response) {
    let filter = {
        start_date: new Date(request.body.start_date),
        end_date: new Date(request.body.end_date),
        group_by: request.body.group_by
    }

    let filteredData = []
    userList.forEach(u => {
        attendanceList.forEach(a => {
            if(u.id === a.user_id && (u.role).includes(filter.group_by)) {
                if(a.date >= filter.start_date && a.date <= filter.end_date) {
                    filteredData.push(a)
                }
            }
        })
    })

    let userIDs = []
    filteredData.forEach(a => {
        if(!(userIDs.includes(a.user_id))) {
            userIDs.push(a.user_id)
        }
    })

    let totalAttendance = {
        hadir: 0,
        izin: 0,
        sakit: 0,
        alpa: 0
    }
    filteredData.forEach(a => {
        Object.keys(totalAttendance).forEach(key => {
            if(a.status == key) {
                totalAttendance[key]++
            }
        })
    })

    let attendanceCount = filteredData.length
    let attendanceRate = {
        hadir_percentage: `${totalAttendance.hadir / attendanceCount * 100} Percent`,
        izin_percentage: `${totalAttendance.izin / attendanceCount * 100} Percent`,
        sakit_percentage: `${totalAttendance.sakit / attendanceCount * 100} Percent`,
        alpa_percentage: `${totalAttendance.alpa / attendanceCount * 100} Percent`
    }

    let groupedAnalysis = {
        group: filter.group_by,
        total_users: userIDs.length,
        attendance_rate: attendanceRate,
        total_attendance: totalAttendance
    }

    return response.json({
        status: "success",
        message: "Attendances have been analyzed",
        data: {
            analysis_period: {
                start_date: (filter.start_date).toISOString().slice(0, 10),
                end_date: (filter.end_date).toISOString().slice(0, 10)
            },
            grouped_analysis: groupedAnalysis
        }
    })
}

module.exports = { getAllAttendance, getAttendances, getSummary, getAnalysis, addAttendance }