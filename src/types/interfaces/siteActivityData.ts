export interface SiteActivityData {
    lower_threshold: ThresholdTypes[];
    updatedTime: string;
    graphData: ActivityReading[];
}

export interface XMLActivity {
    $: {
        status_id: string;
    };
    datetime: string[];
    value: string[];
}

export interface ThresholdXMLActivity {
    $: {
        status_id: string;
    };
    _: string;
}

export interface ThresholdTypes {
    color: string;
    value: number;
}

// A type alias (not an interface) so it satisfies Nivo's `BarDatum` index signature.
export type ActivityReading = {
    color: string;
    datetime: string;
    value: number;
};

export interface ActivityPlotGraphTypes {
    data: ActivityReading[];
}
