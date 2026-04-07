const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "\uD560 \uC77C\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694.",
      });
    }

    const todo = await Todo.create({
      text: text.trim(),
    });

    return res.status(201).json({
      message: "\uD560 \uC77C\uC774 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
      todo,
    });
  } catch (error) {
    return res.status(500).json({
      message:
        "\uD560 \uC77C \uC800\uC7A5 \uC911 \uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return res.json(todos);
  } catch (error) {
    return res.status(500).json({
      message:
        "\uD560 \uC77C \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uB294 \uC911 \uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.",
      error: error.message,
    });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;
    const updates = {};

    if (text !== undefined) {
      if (!text || !text.trim()) {
        return res.status(400).json({
          message: "\uC218\uC815\uD560 \uD560 \uC77C\uC744 \uC785\uB825\uD574\uC8FC\uC138\uC694.",
        });
      }

      updates.text = text.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        return res.status(400).json({
          message:
            "\uC644\uB8CC \uC5EC\uBD80\uB294 true \uB610\uB294 false \uAC12\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4.",
        });
      }

      updates.completed = completed;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message:
          "\uC218\uC815\uD560 \uAC12\uC744 \uCD5C\uC18C \uD558\uB098 \uC774\uC0C1 \uBCF4\uB0B4\uC8FC\uC138\uC694.",
      });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedTodo) {
      return res.status(404).json({
        message: "\uD574\uB2F9 \uD560 \uC77C\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      });
    }

    return res.json({
      message: "\uD560 \uC77C\uC774 \uC218\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
      todo: updatedTodo,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "\uC62C\uBC14\uB978 \uD560 \uC77C ID\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
      });
    }

    return res.status(500).json({
      message:
        "\uD560 \uC77C \uC218\uC815 \uC911 \uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.",
      error: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        message: "\uD574\uB2F9 \uD560 \uC77C\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      });
    }

    return res.json({
      message: "\uD560 \uC77C\uC774 \uC0AD\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
      todo: deletedTodo,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "\uC62C\uBC14\uB978 \uD560 \uC77C ID\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
      });
    }

    return res.status(500).json({
      message:
        "\uD560 \uC77C \uC0AD\uC81C \uC911 \uC624\uB958\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.",
      error: error.message,
    });
  }
});

module.exports = router;
