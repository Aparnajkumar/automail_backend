const express=require("express")

const routes=new express.Router()

const {
  createEmail,
  getAllEmails,
  getEmailById,
  deleteEmail,
  updateEmailStatus,
  manualSend
} = require('./controller/emailController');

routes.post('/', createEmail);
routes.get('/', getAllEmails);
routes.get('/:id', getEmailById);
routes.delete('/:id', deleteEmail);
routes.patch('/:id/status', updateEmailStatus);
routes.post('/:id/send', manualSend);

module.exports=routes