package com.arun.stockmanagement.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "ui_records")
public class UiRecord extends BaseEntity {

    @Column(nullable = false, length = 100)
    private String module;

    @Column(nullable = false, length = 100)
    private String screen;

    @Column(nullable = false, length = 150)
    private String recordKey;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String payloadJson;

    @Column(length = 500)
    private String remarks;

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getScreen() {
        return screen;
    }

    public void setScreen(String screen) {
        this.screen = screen;
    }

    public String getRecordKey() {
        return recordKey;
    }

    public void setRecordKey(String recordKey) {
        this.recordKey = recordKey;
    }

    public String getPayloadJson() {
        return payloadJson;
    }

    public void setPayloadJson(String payloadJson) {
        this.payloadJson = payloadJson;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}