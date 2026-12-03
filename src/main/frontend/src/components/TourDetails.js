import React from "react";
import axios from "axios";
import TourMap from "./TourMap";

const TourDetails = ({ tour, onDelete, onEdit }) => {
    if (!tour) {
        return <div>Select a tour to see the details</div>;
    }

    const onDeleteTour = async () => {
        try {
            await axios.delete(`/tour/id/${tour.id}`);
            onDelete(tour.id);
        } catch (error) {
            console.error("Error deleting the tour", error);
        }
    };

    const downloadPdf = async (url, fileName) => {
        try {
            const response = await axios.get(url, {
                responseType: 'blob',
                params: { target: fileName },
            });
            const blobUrl = window.URL.createObjectURL(
                new Blob([response.data], { type: 'application/pdf' })
            );
            const link = document.createElement('a');
            link.href = blobUrl;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Error creating the report", error);
            alert("Could not create the report. Is the backend running?");
        }
    };

    const onCreateTourReport = () =>
        downloadPdf(`/report/tour/${tour.id}`, "Tour" + tour.id + "_tourReport.pdf");

    const onCreateSummaryReport = () =>
        downloadPdf(`/report/summary`, "summaryReport.pdf");

    const getPopularityString = (popularity) => {
        const popularityMap = [
            "unpopular",
            "slightly popular",
            "moderately popular",
            "popular",
            "very popular"
        ];
        return popularityMap[popularity];
    };

    const getChildFriendlinessString = (childFriendliness) => {
        const childFriendlinessMap = [
            "not child-friendly",
            "not very child-friendly",
            "ok",
            "child-friendly",
            "very child-friendly"
        ];
        return childFriendlinessMap[childFriendliness];
    }

    return (
        <div>
            <h3>{tour.name}</h3>
            <p>{tour.description}</p>
            <div>
                <h4>From:</h4>
                <p>{tour.startLocation}</p>
            </div>
            <div>
                <h4>To:</h4>
                <p>{tour.endLocation}</p>
            </div>
            <p>Transport Type: {tour.transportType}</p>
            <p>Distance: {tour.tourDistance} m</p>
            <p>Estimated Time: {tour.estimatedTime} minutes</p>
            <p>Popularity: {getPopularityString(tour.popularity)}</p>
            <p>Child Friendliness: {getChildFriendlinessString(tour.childFriendliness)}</p>
            <TourMap tourId={tour.id} />
            <button onClick={onEdit} style={{marginRight: '10px'}}>Update Tour</button>
            <button onClick={onDeleteTour}>Delete Tour</button>
            <br/>
            <button onClick={onCreateTourReport} style={{marginRight: '10px', marginTop: '10px'}}>Create Tour-Report</button>
            <button onClick={onCreateSummaryReport} style={{marginTop: '10px'}}>Create Summarize-Report</button>
        </div>
    );
};

export default TourDetails;