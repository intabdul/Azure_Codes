#include <iostream>
#include <string>
#include <fstream>
#include <vector>
#include <cstring>
#include <cstdlib>
#include <sqlite3.h>

// 21. User Login
bool userLogin() {
    std::string username, password;
    std::cout << "Enter username: ";
    std::cin >> username;
    std::cout << "Enter password: ";
    std::cin >> password;

    const std::string hardUser = "admin";
    const std::string hardPass = "12345";

    if (username == hardUser && password == hardPass) {
        std::cout << "Login successful\n";
        return true;
    }
    std::cout << "Invalid credentials\n";
    return false;
}

// 22. Read File
void readFile(const std::string& filename) {
    std::ifstream file(filename);
    if (!file) {
        std::cerr << "File not found\n";
        return;
    }
    std::string line;
    while (std::getline(file, line)) {
        std::cout << line << "\n";
    }
}

// 23. User Registration Array
struct User {
    std::string username;
    std::string email;
};

void registerUsers(int count) {
    User* users = new User[count];
    for (int i = 0; i < count; i++) {
        std::cout << "Enter username: ";
        std::cin >> users[i].username;
        std::cout << "Enter email: ";
        std::cin >> users[i].email;
    }
    std::cout << "Users registered.\n";
    delete[] users;
}

// 24. Execute System Command
void runCommand(const std::string& cmd) {
    std::cout << "Executing: " << cmd << "\n";
    system(cmd.c_str());
}

// 25. Copy String to Buffer
void copyInput(const std::string& input) {
    char buffer[50];
    strncpy(buffer, input.c_str(), sizeof(buffer) - 1);
    buffer[sizeof(buffer) - 1] = '\0';
    std::cout << "Buffer contains: " << buffer << "\n";
}

// 26. Database Retrieval
void getRecordById(int id) {
    sqlite3* db;
    sqlite3_open("app.db", &db);
    std::string query = "SELECT * FROM users WHERE id=" + std::to_string(id);
    char* errMsg = 0;
    sqlite3_exec(db, query.c_str(), [](void*, int argc, char** argv, char** colNames) {
        for (int i = 0; i < argc; i++) {
            std::cout << colNames[i] << ": " << (argv[i] ? argv[i] : "NULL") << "\n";
        }
        return 0;
    }, 0, &errMsg);
    sqlite3_close(db);
}

// 27. Network Packet Buffer
void processPacket(const char* packet, size_t length) {
    char buffer[256];
    size_t copyLen = (length < sizeof(buffer)) ? length : sizeof(buffer) - 1;
    memcpy(buffer, packet, copyLen);
    buffer[copyLen] = '\0';
    std::cout << "Packet data: " << buffer << "\n";
}

// 28. Read Config File
void readConfig(const std::string& filename) {
    std::ifstream file(filename);
    if (!file) {
        std::cerr << "Config file not found\n";
        return;
    }
    std::string line;
    while (std::getline(file, line)) {
        std::cout << "Config: " << line << "\n";
    }
}

// 29. Session Management
struct Session {
    int id;
    std::string token;
};

void manageSessions(int count) {
    Session* sessions = new Session[count];
    for (int i = 0; i < count; i++) {
        sessions[i].id = i + 1;
        sessions[i].token = "token_" + std::to_string(i + 1);
    }
    for (int i = 0; i < count; i++) {
        std::cout << "Session " << sessions[i].id << ": " << sessions[i].token << "\n";
    }
    delete[] sessions;
}

// 30. Store API Key
void storeApiKey(const std::string& key) {
    char apiKey[64];
    strncpy(apiKey, key.c_str(), sizeof(apiKey) - 1);
    apiKey[sizeof(apiKey) - 1] = '\0';
    std::cout << "Stored API Key: " << apiKey << "\n";
}

// Demo main
int main() {
    // Example usage
    userLogin();
    readFile("example.txt");
    registerUsers(2);
    runCommand("echo HelloServer");
    copyInput("SampleInputString");
    getRecordById(1);
    const char* packet = "NetworkPacketData";
    processPacket(packet, strlen(packet));
    readConfig("config.txt");
    manageSessions(3);
    storeApiKey("MY_API_KEY_123456");

    return 0;
}
