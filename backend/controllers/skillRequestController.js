const SkillRequest = require("../models/SkillRequest");

// SEND request
const sendRequest = async (req, res) => {
  try {
    const { toUser, skillToLearn, skillToTeach } = req.body;

    const request = await SkillRequest.create({
      fromUser: req.user._id,
      toUser,
      skillToLearn,
      skillToTeach,
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET my requests
const getMyRequests = async (req, res) => {
  const requests = await SkillRequest.find({
    toUser: req.user._id,
  }).populate("fromUser", "name email");

  res.json(requests);
};

// ACCEPT / REJECT
const updateRequestStatus = async (req, res) => {
  const { status } = req.body;

  const request = await SkillRequest.findById(req.params.id);

  if (!request) {
    return res.status(404).json({ message: "Request not found" });
  }

  request.status = status;
  await request.save();

  res.json(request);
};

module.exports = {
  sendRequest,
  getMyRequests,
  updateRequestStatus,
};
