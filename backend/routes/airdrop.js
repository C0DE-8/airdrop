const express = require("express");
const multer = require("multer");
const pool = require("../db/connectDb");
const router = express.Router();
const util = require("util");
const query = util.promisify(pool.query).bind(pool);
const  verifyToken =require("../middleware/verifyToken")

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); // Ensure the "uploads" folder exists
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});
const upload = multer({ storage });

// Helper function to parse JSON safely
const safeParseJSON = (data, defaultValue) => {
    try {
        return JSON.parse(data);
    } catch (error) {
        return defaultValue;
    }
};

// Async query wrapper
const queryDatabase = (sql, values) =>
    new Promise((resolve, reject) => {
        pool.query(sql, values, (error, results) => {
            if (error) return reject(error);
            resolve(results);
        });
    });

// POST route to handle form submission
router.post("/add-airdrop", upload.single("image_url"), async (req, res) => {
    const {
        name,
        listed_date,
        tier,
        type,
        bakers_number,
        bakers_list,
        chains,
        difficulty_level,
        linked_protocol,
        category,
        timeline,
        funding,
        description,
        how_to_farm,
        cost_to_farm,
        vcs_investors,
        timeline_list,
    } = req.body;

    const image_url = req.file ? req.file.path : null;

    try {
        // Validate required fields
        if (!name || !listed_date || !tier || !type || !image_url) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // Handle empty or invalid date values for `timeline` and `timeline_list`
        const timelineValue = timeline && timeline.trim() ? timeline : null;
        const timelineListValue = timeline_list && timeline_list.trim() ? timeline_list : null;

        // Insert into database
        const sql = `
            INSERT INTO airdrops (
                name, image_url, listed_date, tier, type, bakers_number, bakers_list, chains, difficulty_level, linked_protocol, category, timeline, funding, description, how_to_farm, cost_to_farm, vcs_investors, timeline_list
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [
            name,
            image_url,
            listed_date,
            tier,
            type,
            bakers_number,
            bakers_list,
            chains,
            difficulty_level,
            linked_protocol,
            category,
            timelineValue,
            funding,
            description,
            how_to_farm,
            cost_to_farm,
            vcs_investors,
            timelineListValue,
        ];

        const result = await queryDatabase(sql, values);

        res.status(201).json({
            message: "Airdrop added successfully",
            airdropId: result.insertId,
        });
    } catch (error) { 
        console.error("Error inserting airdrop:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// add task
router.post("/add-task", async (req, res) => {
    const { 
        airdrop_id, 
        name, 
        instruction_list, 
        progress, 
        task_cat, 
        task_type, 
        time_to_complete, 
        already_tried, 
        airdrop_link 
    } = req.body;

    try {
        // Validate required fields
        if (!airdrop_id || !name) {
            return res.status(400).json({ error: "Missing required fields: airdrop_id and name are required" });
        }

        // Insert the task into the database
        const sql = `
            INSERT INTO tasks (
                airdrop_id, 
                name, 
                instruction_list, 
                progress, 
                task_cat, 
                task_type, 
                time_to_complete, 
                already_tried, 
                airdrop_link
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [
            airdrop_id, 
            name, 
            instruction_list, 
            progress || 0, 
            task_cat, 
            task_type, 
            time_to_complete, 
            already_tried || null, 
            airdrop_link || null
        ];

        const result = await queryDatabase(sql, values);

        res.status(201).json({
            message: "Task added successfully",
            taskId: result.insertId,
        });
    } catch (error) {
        console.error("Error adding task:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});


//airdrop
router.get("/airdrops", async (req, res) => {
  try {
    // Fetch all airdrops
    const airdropsSql = "SELECT * FROM airdrops";
    const airdrops = await queryDatabase(airdropsSql);

    // Fetch all tasks
    const tasksSql = "SELECT * FROM tasks";
    const tasks = await queryDatabase(tasksSql);

    // Group tasks by airdrop_id
    const airdropsWithTasks = airdrops.map((airdrop) => {
      const airdropTasks = tasks.filter((task) => task.airdrop_id === airdrop.id);
      return { ...airdrop, tasks: airdropTasks };
    });

    res.status(200).json({ airdrops: airdropsWithTasks });
  } catch (error) {
    console.error("Error fetching airdrops:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// get by airdrop id
router.get("/airdrops/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // Fetch the specific airdrop by id
    const airdropSql = "SELECT * FROM airdrops WHERE id = ?";
    const airdropResult = await queryDatabase(airdropSql, [id]);

    if (airdropResult.length === 0) {
      return res.status(404).json({ error: "Airdrop not found" });
    }

    const airdrop = airdropResult[0];

    // Fetch tasks associated with the airdrop
    const tasksSql = "SELECT * FROM tasks WHERE airdrop_id = ?";
    const tasks = await queryDatabase(tasksSql, [id]);

    // Combine the airdrop data with its tasks
    const airdropWithTasks = { ...airdrop, tasks };

    res.status(200).json({ airdrop: airdropWithTasks });
  } catch (error) {
    console.error("Error fetching airdrop by ID:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get the first 10 airdrops with tasks
router.get("/airdrops-ten", async (req, res) => {
  try {
    // Fetch the first 10 airdrops
    const airdropsSql = "SELECT * FROM airdrops LIMIT 10";
    const airdrops = await queryDatabase(airdropsSql);

    // Fetch all tasks
    const tasksSql = "SELECT * FROM tasks";
    const tasks = await queryDatabase(tasksSql);

    // Group tasks by airdrop_id
    const airdropsWithTasks = airdrops.map((airdrop) => {
      const airdropTasks = tasks.filter((task) => task.airdrop_id === airdrop.id);
      return { ...airdrop, tasks: airdropTasks };
    });

    res.status(200).json({ airdrops: airdropsWithTasks });
  } catch (error) {
    console.error("Error fetching airdrops:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});


// get by id 
router.get("/tasks/:airdrop_id", async (req, res) => {
  const { airdrop_id } = req.params;

  try {
    const sql = "SELECT * FROM tasks WHERE airdrop_id = ?";
    const tasks = await queryDatabase(sql, [airdrop_id]);

    res.status(200).json({ tasks });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update airdrop by ID
router.put("/update-airdrop/:id", upload.single("image_url"), async (req, res) => {
    const { id } = req.params;
    const {
        name,
        listed_date,
        tier,
        type,
        bakers_number,
        bakers_list,
        chains,
        difficulty_level,
        linked_protocol,
        category,
        timeline,
        funding,
        description,
        how_to_farm,
        cost_to_farm,
        vcs_investors,
        timeline_list,
    } = req.body;

    const image_url = req.file ? req.file.path : null;

    try {
        // Validate required fields
        if (!name || !listed_date || !tier || !type) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // Update query
        const sql = `
            UPDATE airdrops 
            SET name = ?, 
                image_url = COALESCE(?, image_url), 
                listed_date = ?, 
                tier = ?, 
                type = ?, 
                bakers_number = ?, 
                bakers_list = ?, 
                chains = ?, 
                difficulty_level = ?, 
                linked_protocol = ?, 
                category = ?, 
                timeline = ?, 
                funding = ?, 
                description = ?, 
                how_to_farm = ?, 
                cost_to_farm = ?, 
                vcs_investors = ?, 
                timeline_list = ?
            WHERE id = ?
        `;
        const values = [
            name,
            image_url,
            listed_date,
            tier,
            type,
            bakers_number,
            bakers_list,
            chains,
            difficulty_level,
            linked_protocol,
            category,
            timeline,
            funding,
            description,
            how_to_farm,
            cost_to_farm,
            vcs_investors,
            timeline_list,
            id,
        ];

        await queryDatabase(sql, values);

        res.status(200).json({ message: "Airdrop updated successfully" });
    } catch (error) {
        console.error("Error updating airdrop:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});


// Delete airdrop by ID
router.delete("/delete-airdrop/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const sql = "DELETE FROM airdrops WHERE id = ?";
        await queryDatabase(sql, [id]);

        res.status(200).json({ message: "Airdrop deleted successfully" });
    } catch (error) {
        console.error("Error deleting airdrop:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Update task by ID
router.put("/update-task/:id", async (req, res) => {
    const { id } = req.params;
    const { 
        name, 
        instruction_list, 
        progress, 
        task_cat, 
        task_type, 
        time_to_complete, 
        already_tried, 
        airdrop_link 
    } = req.body;

    try {
        // Validate required fields
        if (!name) {
            return res.status(400).json({ error: "Missing required fields: name is required" });
        }

        // Update query
        const sql = `
            UPDATE tasks 
            SET 
                name = ?, 
                instruction_list = ?, 
                progress = ?, 
                task_cat = ?, 
                task_type = ?, 
                time_to_complete = ?, 
                already_tried = ?, 
                airdrop_link = ?
            WHERE id = ?
        `;
        const values = [
            name, 
            instruction_list, 
            progress || 0, 
            task_cat, 
            task_type, 
            time_to_complete, 
            already_tried || null, 
            airdrop_link || null, 
            id
        ];

        await queryDatabase(sql, values);

        res.status(200).json({ message: "Task updated successfully" });
    } catch (error) {
        console.error("Error updating task:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});


// Delete task by ID
router.delete("/delete-task/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const sql = "DELETE FROM tasks WHERE id = ?";
        await queryDatabase(sql, [id]);

        res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        console.error("Error deleting task:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

router.get("/airdrops-count", async (req, res) => {
  try {
    const sql = "SELECT COUNT(*) AS count FROM airdrops";
    const result = await queryDatabase(sql);
    const count = result[0]?.count || 0;

    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching airdrop count:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/airdrops/category/:category", async (req, res) => {
  const { category } = req.params;

  try {
    // Fetch airdrops by category
    const sql = "SELECT * FROM airdrops WHERE category = ?";
    const airdrops = await queryDatabase(sql, [category]);

    res.status(200).json({ airdrops });
  } catch (error) {
    console.error("Error fetching airdrops by category:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/airdrops/search/old", async (req, res) => {
  try {
    const { name } = req.query;

    // Check if 'name' parameter is provided
    if (!name) {
      return res.status(400).json({ error: "Search term 'name' is required" });
    }

    console.log(`Searching for airdrops with name: ${name}`);

    // Query the database
    const airdropsSql = "SELECT * FROM airdrops WHERE name LIKE ?";
    const airdrops = await queryDatabase(airdropsSql, [`%${name}%`]);

    console.log("Query results:", airdrops);

    // Check if no airdrops were found
    if (!airdrops || airdrops.length === 0) {
      return res.status(404).json({ error: "Airdrop not found" });
    }

    // Return the found airdrops
    res.status(200).json({ airdrops });
  } catch (error) {
    console.error("Error searching airdrops:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/search", async (req, res) => {
    try {
        // Extract name from query parameters
        const { name } = req.query;
  
        // If no name parameter is provided, return a 400 error
        if (!name) {
            return res.status(400).json({ error: 'name query parameter is required' });
        }

        // Query the database for airdrops with names that match the query
        const airdrops = await query('SELECT * FROM airdrops WHERE name LIKE ?', [`%${name}%`]);

        // Return the list of matching airdrops as JSON
        res.status(200).json(airdrops);
    } catch (error) {
        // Log any errors and send a server error response
        console.error('Error searching for airdrops:', error);
        res.status(500).json({ error: "Server error: " + error.message });
    }
});

// Route to store the Privy token
router.post('/store-token', (req, res) => {
    const { token } = req.body; // Extract token from request body

    // Check if the token exists in the request body
    if (!token) {
        return res.status(400).json({ message: "Token is required." });
    }

    // Log the token for debugging purposes (remove in production)
    console.log("Received token:", token);

    // First, check if the token already exists in the database
    pool.query('SELECT * FROM user_tokens WHERE token = ?', [token], (err, results) => {
        if (err) {
            // Log the error for debugging purposes
            console.error("Error checking if token exists:", err);
            return res.status(500).json({ message: "Error checking token existence." });
        }

        // If the token already exists, return a response indicating this
        if (results.length > 0) {
            console.log("Token already exists.");
            return res.status(400).json({ message: "Token already exists." });
        }

        // If the token doesn't exist, insert it into the database
        pool.query('INSERT INTO user_tokens (token) VALUES (?)', [token], (err, result) => {
            if (err) {
                // Log the error for debugging purposes
                console.error("Error saving token to database:", err);
                return res.status(500).json({ message: "Error saving token." });
            }

            // Log the result of the query for debugging
            console.log("Token saved successfully:", result);
            return res.status(200).json({ message: "Token saved successfully!" });
        });
    });
});

// Route to mark a specific task as completed for the logged-in user
router.put("/tasks/:task_id/complete", verifyToken, async (req, res) => {
    const { task_id } = req.params;  // Get the task ID from the URL
    const { airdrop_id } = req.body;  // Get the airdrop_id from the request body
    const token = req.headers["authorization"].split(" ")[1];  // Get user token from authorization header

    try {
        // 1. Check if the airdrop exists (optional but recommended)
        const airdropSql = "SELECT * FROM airdrops WHERE id = ?";
        const airdrop = await queryDatabase(airdropSql, [airdrop_id]);

        if (airdrop.length === 0) {
            return res.status(404).json({ message: "Airdrop not found." });
        }

        // 2. Check if the task exists
        const taskSql = "SELECT * FROM tasks WHERE id = ? AND airdrop_id = ?";
        const task = await queryDatabase(taskSql, [task_id, airdrop_id]);

        if (task.length === 0) {
            return res.status(404).json({ message: "Task not found for this airdrop." });
        }

        // 3. Check if the user has already completed this task
        const checkCompletionSql = "SELECT * FROM user_tasks WHERE user_token = ? AND task_id = ?";
        const existingCompletion = await queryDatabase(checkCompletionSql, [token, task_id]);

        if (existingCompletion.length > 0) {
            return res.status(400).json({ message: "This task has already been completed by the user." });
        }

        // 4. Mark the task as completed for the user by inserting into user_tasks
        const insertCompletionSql = "INSERT INTO user_tasks (user_token, task_id, completed_at, airdrop_id) VALUES (?, ?, NOW(), ?)";
        await queryDatabase(insertCompletionSql, [token, task_id, airdrop_id]);

        res.status(200).json({ message: "Task marked as completed successfully!" });
    } catch (error) {
        console.error("Error marking task as completed:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Route to get all tasks for a specific user via user_token
router.get("/user/tasks", verifyToken, async (req, res) => {
    const token = req.headers["authorization"].split(" ")[1];  // Get user token from authorization header

    try {
        // Query to get all tasks for the user, along with task details
        const userTasksSql = `
            SELECT t.*, ut.completed_at
            FROM tasks t
            JOIN user_tasks ut ON t.id = ut.task_id
            WHERE ut.user_token = ?
        `;
        
        const userTasks = await queryDatabase(userTasksSql, [token]);

        if (userTasks.length === 0) {
            return res.status(404).json({ message: "No tasks found for this user." });
        }

        // Return the list of tasks for the user
        res.status(200).json({ tasks: userTasks });
    } catch (error) {
        console.error("Error fetching user tasks:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Route to get all completed tasks for a user via airdrop_id and user_token
router.get("/user/completed-tasks/:airdrop_id", verifyToken, async (req, res) => {
    const { airdrop_id } = req.params; // Get airdrop ID from the URL
    const token = req.headers["authorization"].split(" ")[1]; // Get user token from authorization header

    try {
        // Query to get all completed tasks for the user under the specified airdrop
        const completedTasksSql = `
            SELECT t.*, ut.completed_at, t.instruction_list
            FROM tasks t
            JOIN user_tasks ut ON t.id = ut.task_id
            WHERE ut.user_token = ? AND t.airdrop_id = ? AND ut.completed_at IS NOT NULL
        `;

        const completedTasks = await queryDatabase(completedTasksSql, [token, airdrop_id]);

        if (completedTasks.length === 0) {
            return res.status(404).json({ message: "No completed tasks found for this user in the specified airdrop." });
        }

        // Return the list of completed tasks with their instruction_list
        res.status(200).json({ tasks: completedTasks });
    } catch (error) {
        console.error("Error fetching completed tasks:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Route to show user task progress for a specific airdrop
router.get("/user/progress/:airdrop_id", verifyToken, async (req, res) => {
    const token = req.headers["authorization"].split(" ")[1];  // Get user token from authorization header
    const { airdrop_id } = req.params;  // Get airdrop_id from URL parameters

    try {
        // 1. Get total tasks for the given airdrop_id
        const totalTasksSql = "SELECT COUNT(*) AS total_tasks FROM tasks WHERE airdrop_id = ?";
        const totalTasksResult = await queryDatabase(totalTasksSql, [airdrop_id]);
        const totalTasks = totalTasksResult[0].total_tasks;

        if (totalTasks === 0) {
            return res.status(404).json({ message: "No tasks found for this airdrop." });
        }

        // 2. Get completed tasks for the given user and airdrop_id
        const completedTasksSql = `
            SELECT COUNT(*) AS completed_tasks 
            FROM user_tasks 
            WHERE user_token = ? AND airdrop_id = ? AND completed_at IS NOT NULL
        `;
        const completedTasksResult = await queryDatabase(completedTasksSql, [token, airdrop_id]);
        const completedTasks = completedTasksResult[0].completed_tasks;

        // 3. Calculate progress percentage
        const progress = (completedTasks / totalTasks) * 100;

        // 4. Respond with progress data
        res.status(200).json({
            airdrop_id,
            total_tasks: totalTasks,
            completed_tasks: completedTasks,
            progress_percentage: progress.toFixed(2), // Rounded to 2 decimal places
        });
    } catch (error) {
        console.error("Error fetching user task progress:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Original route to get all airdrops (for pagination, etc.)
router.get('/airdrops', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  try {
    const [airdrops] = await pool.query('SELECT * FROM airdrops LIMIT ? OFFSET ?', [limit, offset]);
    res.json({ airdrops });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});


module.exports = router;
