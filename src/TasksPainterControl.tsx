import { BaseControlParams, BaseControlState, BaseControl } from "@docsvision/webclient/System/BaseControl";
import { ControlImpl } from "@docsvision/webclient/System/ControlImpl";
import TasksPainter from "./TasksPainter";
import React from "react";

export class TasksPainterControlParams extends BaseControlParams {

}

export interface TasksPainterControlState extends TasksPainterControlParams, BaseControlState {

}
export class TasksPainterControl extends BaseControl<TasksPainterControlParams, TasksPainterControlState> {

    protected createParams() {
        return new TasksPainterControlParams();
    }

    protected createImpl() {
        return new ControlImpl(this.props, this.state, this.renderControl.bind(this));
    }

    renderControl() {
        return (
            <TasksPainter position={{ top: 100, right: 50 }}
            requiredSelector="table.dv-table.dv-table-layout-fixed"
            selectedCardIds={["a335d1fd-0de1-414d-a7f1-597f87716094", "a335d1fd-0de1-414d-a7f1-597f87716095", "a335d1fd-0de1-414d-a7f1-597f87716096"]}/>
        );
    }
}