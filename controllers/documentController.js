let documents = require('../models/documentModel');

// CREATE
exports.createDocument = (req, res) => {
  const { title, description, file } = req.body;

  if (!title || !description || !file) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newDocument = {
    id: documents.length + 1,
    title,
    description,
    file
  };

  documents.push(newDocument);

  res.status(201).json({
    message: "Document created",
    data: newDocument
  });
};

// READ ALL
exports.getDocuments = (req, res) => {
  res.json(documents);
};

// READ BY ID
exports.getDocumentById = (req, res) => {
  const document = documents.find(d => d.id == req.params.id);

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  res.json(document);
};

// UPDATE
exports.updateDocument = (req, res) => {
  const document = documents.find(d => d.id == req.params.id);

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  document.title = req.body.title || document.title;
  document.description = req.body.description || document.description;
  document.file = req.body.file || document.file;

  res.json({
    message: "Document updated",
    data: document
  });
};

// DELETE
exports.deleteDocument = (req, res) => {
  documents = documents.filter(d => d.id != req.params.id);

  res.json({ message: "Document deleted" });
};