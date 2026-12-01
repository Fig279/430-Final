import React from 'react';
import { STATUSES } from '../statuses.js';

// pipeline stats for premium accounts, free accounts see an upgrade prompt
const StatsPanel = (props) => {
    const applications = props.applications;

    if(!props.isPremium) {
        return (
            <div className="statsPanel locked">
                <h2>Pipeline stats</h2>
                <p>Stats are a premium feature. Upgrade to see how your search is going at a glance.</p>
                <button className="formSubmit" onClick={props.onUpgrade}>Upgrade to premium</button>
                <p className="planNote">Demo only, no payment information is collected</p>
            </div>
        );
    }

    const countFor = (status) => applications.filter((app) => app.status === status).length;
    const total = applications.length;

    const tiles = [
        {label: 'Total', value: total},
        {label: 'Active', value: total - countFor('Rejected')},
        {label: 'Interviews', value: countFor('Interview')},
        {label: 'Offers', value: countFor('Offer')},
    ];

    return (
        <div className="statsPanel">
            <h2>Pipeline stats</h2>

            <div className="statTiles">
                {tiles.map((tile) => (
                    <div className="statTile" key={tile.label}>
                        <span className="statValue">{tile.value}</span>
                        <span className="statLabel">{tile.label}</span>
                    </div>
                ))}
            </div>

            <div className="statBars">
                {STATUSES.map((status) => {
                    const count = countFor(status);
                    // bar width is the share of all applications
                    const percent = total === 0 ? 0 : (count / total) * 100;

                    return (
                        <div className="statBarRow" key={status}>
                            <span className="statBarLabel">{status}</span>
                            <div className="statBarTrack">
                                <div className="statBarFill" style={{width: `${percent}%`}}></div>
                            </div>
                            <span className="statBarCount">{count}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StatsPanel;
