import React from "react";
import PropTypes from "prop-types";
import { v4 } from "uuid";
import ReusableForm from "./ReusableForm";

function EditTicketForm(props) {

    function handleEditTicketFormSubmission(event) {
    event.preventDefault();
    props.onEditTicket({
        names: event.target.names.value,
        location: event.target.location.value,
        issue: event.target.issue.value,
        id: v4()
    });
  }

    return (
        <React.Fragment>
            <ReusableForm 
                formSubmissionHandler={handleEditTicketFormSubmission}
                buttonText="Update Ticket"
            />
            
        </React.Fragment>
    );
}

EditTicketForm.propTypes = {
    ticket: PropTypes.object,
    onNewTicketCreation: PropTypes.func
};

export default EditTicketForm;