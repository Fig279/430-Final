import React, { useState } from 'react';
import ApplicationCard from './ApplicationCard.jsx';
import { STATUSES } from '../statuses.js';

// one column per status, cards can be dropped on a column at any position
const PipelineBoard = (props) => {
    const [draggingId, setDraggingId] = useState(null);
    const [overStatus, setOverStatus] = useState(null);

    const clearDrag = () => {
        setDraggingId(null);
        setOverStatus(null);
    };

    // keep the highlight unless the pointer moved onto a child of the column
    const handleDragLeave = (e) => {
        if(!e.currentTarget.contains(e.relatedTarget)) {
            setOverStatus(null);
        }
    };

    // position is how many other cards in the column sit above the pointer
    const getDropIndex = (columnElement, draggedId, pointerY) => {
        const cards = Array.from(columnElement.querySelectorAll('.applicationCard'))
            .filter((element) => element.dataset.id !== draggedId);

        return cards.filter((element) => {
            const box = element.getBoundingClientRect();
            return pointerY > box.top + box.height / 2;
        }).length;
    };

    const handleDrop = (e, status) => {
        e.preventDefault();
        const id = e.dataTransfer.getData('application/x-job-card');
        const index = getDropIndex(e.currentTarget, id, e.clientY);
        const columnCards = props.applications.filter((app) => app.status === status);
        const currentIndex = columnCards.findIndex((app) => app._id === id);

        // dragend can miss a card that moved columns, so clear here too
        clearDrag();

        const dragged = props.applications.find((app) => app._id === id);
        if(!dragged || (dragged.status === status && currentIndex === index)) {
            return;
        }
        props.onMove(id, status, index);
    };

    const columns = STATUSES.map((status) => {
        const cards = props.applications.filter((app) => app.status === status);

        return (
            <div
                className={overStatus === status ? 'boardColumn dragOver' : 'boardColumn'}
                key={status}
                onDragOver={(e) => {
                    e.preventDefault();
                    setOverStatus(status);
                }}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, status)}
            >
                <h3 className="columnHeader">
                    {status} <span className="columnCount">{cards.length}</span>
                </h3>
                {cards.length === 0 && <p className="columnEmpty">Nothing here yet</p>}
                {cards.map((app) => (
                    <ApplicationCard
                        key={app._id}
                        application={app}
                        isDragging={draggingId === app._id}
                        onDragStart={setDraggingId}
                        onDragEnd={clearDrag}
                        onSave={props.onSave}
                        onDelete={props.onDelete}
                    />
                ))}
            </div>
        );
    });

    return (
        <div className="pipelineBoard">
            {columns}
        </div>
    );
};

export default PipelineBoard;
