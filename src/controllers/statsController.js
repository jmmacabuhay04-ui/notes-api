const { Note } = require("../../models");
const { sequelize } = require("../../config/database");

const getNoteStats = async (req, res) => {
  try {
    // Overview counts
    const [totalNotes, pinnedNotes, archivedNotes] = await Promise.all([
      Note.count(),
      Note.count({ where: { isPinned: true } }),
      Note.count({ where: { isArchived: true } }),
    ]);

    // Count by category
    const categoryCounts = await Note.findAll({
      attributes: [
        "category",
        [sequelize.fn("COUNT", sequelize.col("id")), "count"],
      ],
      group: ["category"],
      raw: true,
    });

    // Count by priority
    const priorityCounts = await Note.findAll({
      attributes: [
        "priority",
        [sequelize.fn("COUNT", sequelize.col("id")), "count"],
      ],
      group: ["priority"],
      raw: true,
    });

    res.json({
      success: true,
      data: {
        overview: {
          total: totalNotes,
          pinned: pinnedNotes,
          archived: archivedNotes,
          active: totalNotes - archivedNotes,
        },
        categories: categoryCounts,
        priorities: priorityCounts,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getNoteStats };
const { Note } = require("../../models");
const { Op } = require("sequelize");

// Bulk delete multiple notes
const bulkDeleteNotes = async (req, res) => {
  try {
    const { noteIds } = req.body;

    // Validate input
    if (!Array.isArray(noteIds) || noteIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "noteIds array is required",
        example: { noteIds: ["uuid1", "uuid2", "uuid3"] },
      });
    }

    // Perform bulk delete
    const deletedCount = await Note.destroy({
      where: {
        id: {
          [Op.in]: noteIds,
        },
      },
    });

    res.json({
      success: true,
      message: `${deletedCount} notes deleted successfully`,
      deletedCount,
      requestedCount: noteIds.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { bulkDeleteNotes };