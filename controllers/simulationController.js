const Simulation =
require("../models/simulationModel");

// GET

const getSimulations =
async (req, res) => {

  try {

    const simulations =
    await Simulation.find();

    res.json(simulations);

  } catch (error) {

    res.status(500).json({

      message:error.message
    });
  }
};

// CREATE

const createSimulation =
async (req, res) => {

  try {

    const {

      title,

      category,

      description

    } = req.body;

    if (
      !title ||
      !category ||
      !description
    ) {

      return res.status(400).json({

        message:
        "All fields required"
      });
    }

    const simulation =
    await Simulation.create({

      title,

      category,

      description
    });

    res.status(201).json(
      simulation
    );

  } catch (error) {

    res.status(500).json({

      message:error.message
    });
  }
};

// UPDATE

const updateSimulation =
async (req, res) => {

  try {

    const simulation =
    await Simulation.findById(
      req.params.id
    );

    if (!simulation) {

      return res.status(404).json({

        message:
        "Simulation not found"
      });
    }

    simulation.status =
    req.body.status ||
    simulation.status;

    await simulation.save();

    res.json(simulation);

  } catch (error) {

    res.status(500).json({

      message:error.message
    });
  }
};

// DELETE

const deleteSimulation =
async (req, res) => {

  try {

    const simulation =
    await Simulation.findById(
      req.params.id
    );

    if (!simulation) {

      return res.status(404).json({

        message:
        "Simulation not found"
      });
    }

    await simulation.deleteOne();

    res.json({

      message:
      "Simulation Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({

      message:error.message
    });
  }
};

module.exports = {

  getSimulations,

  createSimulation,

  updateSimulation,

  deleteSimulation
};