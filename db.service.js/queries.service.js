module.exports = {

    CREATE_DATABASE: `CREATE DATABASE IF NOT EXISTS ems`,

    CREATE_TABLE_USERS: `CREATE TABLE IF NOT EXISTS users (
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        profile_picture VARCHAR(150),
        first_name VARCHAR(50),
        last_name VARCHAR(50),
        email VARCHAR(100),
        password VARCHAR(255),
        user_type INT,
        designation VARCHAR(20),
        date_of_joining DATE
    );`,

    CREATE_TABLE_MANAGER: `CREATE TABLE IF NOT EXISTS manager (
        manager_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        role VARCHAR(15),
        FOREIGN KEY (user_id) REFERENCES users(user_id)
    );`,

    CREATE_TABLE_ATTENDANCE: `CREATE TABLE IF NOT EXISTS attendance (
        attendance_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        attendance_picture VARCHAR(150),
        location VARCHAR(50),
        attendance_date_time DATETIME,
        time_zone VARCHAR(50),
        clock_type VARCHAR(3),
        FOREIGN KEY (user_id) REFERENCES users(user_id)
    );`,

    CREATE_TABLE_EMPLOYEE: `CREATE TABLE IF NOT EXISTS employee (
        employee_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        reporting_manager_from_users INT,
        contract_start_date Date,
        contract_end_date Date,
        pay INT,
        signed_contract_pdf VARCHAR(150),
        contract_status INT,
        FOREIGN KEY (user_id) REFERENCES users(user_id),
        FOREIGN KEY (reporting_manager_from_users) REFERENCES users(user_id)
    );`,

    CREATE_TABLE_EMPLOYEE_PROGESS: `CREATE TABLE IF NOT EXISTS employee_progress (
        employee_progress_id INT AUTO_INCREMENT PRIMARY KEY,
        employee_id INT,
        progress_date DATE,
        FOREIGN KEY (employee_id) REFERENCES employee(employee_id)
    );`,

    CREATE_TABLE_EMPLOYEE_PROGESS_DETAIL: `CREATE TABLE IF NOT EXISTS employee_progress_detail (
        employee_progress_detail_id INT AUTO_INCREMENT PRIMARY KEY,
        employee_progress_id INT,
        hours VARCHAR(15),
        title VARCHAR(50),
        description VARCHAR(250),
        FOREIGN KEY (employee_progress_id) REFERENCES employee_progress(employee_progress_id)
    );`,

    INSERT_INTO_USERS: `INSERT INTO users
    (first_name, last_name, email, password, user_type, designation, date_of_joining)
     VALUES (?,?,?,?,?,?,?)`,

    INSERT_INTO_MANAGER: `INSERT INTO manager
    (user_id,role)
     VALUES (?,?)`,

    INSERT_INTO_EMPLOYEE: `INSERT INTO employee
     (user_id)
     VALUES(?);`,

    INSERT_INTO_ATTENDANCE: `INSERT INTO attendance
    (user_id, attendance_picture, location, attendance_date_time, time_zone, clock_type)
     VALUES (?,?,?,?,?,?)`,

    CHECK_USER_REGISTERED: `
    SELECT email, user_type 
    FROM users 
    WHERE email=? AND user_type=?`,

    LOGIN_USER: `
    SELECT * 
    FROM users 
    WHERE email=? AND password=? AND user_type=?`,

    LOGIN_MANAGER: `
    select
	*
    from
	users
    inner join manager on
	manager.user_id = users.user_id
    where
	users.email = ?
	and users.password  = ?
	and users.user_type =?
    `,

    CHECK_MOST_RECENT_ATTENDANCE_TIME: `
    select
    attendance.time_zone,
	attendance.attendance_date_time
    from
	attendance
    inner join
    users on
	attendance.user_id = users.user_id
    where
	users.user_id = ? and attendance.clock_type = ? 
    order by
	attendance.attendance_date_time desc
    limit 1;
    `,

    // GET_ALL_MANAGER_ATTENDANCE: `
    // SELECT
    // *
    // FROM
    // attendance
    // INNER JOIN
    // users ON attendance.user_id = users.user_id
    // WHERE
    // users.user_type = 2;
    // `,

    GET_ALL_MANAGER_ATTENDANCE: `
    SELECT *
    FROM attendance
    INNER JOIN users ON attendance.user_id = users.user_id
    WHERE 
    users.user_type = 2
    AND (
        (? IS NULL OR YEAR(attendance.attendance_date_time) = ?) 
        AND 
        (? IS NULL OR MONTH(attendance.attendance_date_time) = ?)
    )
    `,

    GET_ALL_EMPLOYEE_ATTENDANCE: `
    SELECT
    *
    FROM
    attendance
    INNER JOIN
    users ON attendance.user_id = users.user_id
    WHERE
    users.user_type = 3;
    `,

    // GET_ALL_EMPLOYEE_ATTENDANCE_AND_PROGRESS: `
    // SELECT
    // *
    // FROM
    // attendance
    // INNER JOIN
    // users ON attendance.user_id = users.user_id
    // inner join employee on employee.user_id =users.user_id 
    // inner join employee_progress on employee_progress.employee_id =employee.employee_id 
    // inner join employee_progress_detail on employee_progress_detail.employee_progress_id  =employee_progress.employee_progress_id  
    // WHERE
    // users.user_type = 3
    // `,

    GET_ALL_EMPLOYEE_ATTENDANCE_AND_PROGRESS: `
    select
	*
    from
	attendance
    inner join
    users on
	attendance.user_id = users.user_id
    inner join employee on
	employee.user_id = users.user_id
    inner join employee_progress_detail on
	employee_progress_detail.attendance_id = attendance.attendance_id
    where
	users.user_type = 3
    AND (
        (? IS NULL OR YEAR(attendance.attendance_date_time) = ?) 
        AND 
        (? IS NULL OR MONTH(attendance.attendance_date_time) = ?)
    )
    `,

    GET_ATTENDANCE_BY_USER_ID: `
    SELECT
    *
    FROM
    attendance
    INNER JOIN
    users ON attendance.user_id = users.user_id
    WHERE
    users.user_id=?
    AND (
        (? IS NULL OR YEAR(attendance.attendance_date_time) = ?) 
        AND 
        (? IS NULL OR MONTH(attendance.attendance_date_time) = ?)
    )
    `,

    GET_ALL_MANAGERS: `
    select
	*
    from
	users
    inner join manager on
	manager.user_id = users.user_id
    where
	users.user_type =?;
    `,

    GET_ALL_EMPLOYEE: `
    select
	*
    from
	users
    inner join employee on
	employee.user_id = users.user_id
    where
	users.user_type =?;
    `,

    GET_CLOCKIN_STATUS_BY_USERID_AND_DATE: `
    select
    clock_type
    from
    attendance
    where
    user_id =?
    and
    DATE(attendance_date_time) =?
    order by
	attendance_date_time desc
    limit 1;
    `,

    GET_EMPLOYEE_ID: `
    select
    employee_id 
    from 
    employee
    where user_id=?
    `,

    INSERT_INTO_EMPLOYEE_PROGRESS: `INSERT INTO employee_progress
    (employee_id, progress_date)
    VALUES(?, ?);`,

    INSERT_INTO_EMPLOYEE_PROGRESS_DETAILS: `INSERT INTO employee_progress_detail
    ( start_time, title, description, end_time, attendance_id)
    VALUES(?, ?, ?, ?, ?);`,

    GET_CLOCKIN_TIME_BY_USERID_AND_DATE: `
    select
    attendance_date_time
    from
    attendance
    where
    user_id =?
    and
    DATE(attendance_date_time) =?
    order by
	attendance_date_time desc
    limit 1;
    `,

    CHECK_PROGRESS: `
    select
	employee_progress_detail.start_time,
    employee_progress_detail.end_time,
    employee_progress_detail.title,
    employee_progress_detail.description
    from
	attendance
    inner join 
    employee_progress_detail on attendance.attendance_id =employee_progress_detail.attendance_id 
    where 	
    attendance.attendance_id =?
    and
    employee_progress_detail.start_time =? 
    and
    employee_progress_detail.end_time =? 
    and
    DATE(attendance.attendance_date_time) =?
    `,

    GET_EMPLOYEE_ATTENDANCE_ID: `
    select
	*
    from
	attendance
    where
	user_id = ?
    and
    DATE(attendance_date_time) =?
    `,

    GET_EMPLOYEE_PROGRESS_DETAIL: `
    SELECT
    attendance.attendance_id,
    attendance.attendance_date_time,
    employee_progress_detail.start_time,
    employee_progress_detail.end_time,
    employee_progress_detail.title,
    employee_progress_detail.description
    FROM
    attendance
    inner join employee_progress_detail on
	employee_progress_detail.attendance_id = attendance.attendance_id
    WHERE
    attendance.attendance_id =?
    and
    DATE(attendance.attendance_date_time) =?
    `,
}
