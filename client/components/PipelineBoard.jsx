import { useState } from 'react';
import ApplicationCard from './ApplicationCard.jsx';
import { STATUSES } from '../statuses.js';
import { statusStyles } from '../styles.js';

// one column per status, cards can be dropped on a column at any position
const PipelineBoard = (props) => {
    const [draggingId, setDraggingId] = useState(null);
    const [overStatus, setOverStatus] = useState(null);

    // reset the drag highlight and dragged card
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

    // move the dropped card to this column and position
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
        const base = 'min-h-48 rounded-xl p-3 transition';
        const columnClass = overStatus === status
            ? `${base} bg-indigo-50 ring-2 ring-indigo-400`
            : `${base} bg-slate-100 ring-1 ring-slate-200`;

        return (
            <div
                className={columnClass}
                key={status}
                onDragOver={(e) => {
                    e.preventDefault();
                    setOverStatus(status);
                }}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, status)}
            >
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <span className={`h-2.5 w-2.5 rounded-full ${statusStyles[status].dot}`}></span>
                    {status}
                    <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
                        {cards.length}
                    </span>
                </h3>
                <div className="space-y-2">
                    {cards.length === 0 && (
                        <p className="rounded-lg border border-dashed border-slate-300 py-6 text-center text-xs text-slate-400">
                            No applications
                        </p>
                    )}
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
            </div>
        );
    });

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
            {columns}
        </div>
    );
};

export default PipelineBoard;
