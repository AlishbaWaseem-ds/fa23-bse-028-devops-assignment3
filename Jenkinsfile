pipeline {
    agent { label 'fa23-bse-028-linux' }

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
    }

    // Jenkins checks GitHub for new pushes about every 2 minutes
    triggers { pollSCM('H/2 * * * *') }

    environment {
        REPORT_URL = 'http://host.docker.internal:5001/report'
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Environment Check') {
            steps {
                sh 'rm -rf reports && mkdir reports'
                sh 'echo "Job: $JOB_NAME | Build: $BUILD_NUMBER | Agent: $NODE_NAME"'
                sh 'node --version && python3 --version'
            }
        }
        stage('Install Dependencies') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    sh '''
                        python3 -m venv .venv
                        . .venv/bin/activate
                        pip install -r requirements.txt
                    '''
                }
            }
        }
        stage('Test') {
            steps {
                // Marks the build FAILED but lets the report stages still run
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    sh '''
                        rm -f test-report.json
                        node scripts/run-tests.js > reports/test-output.txt 2>&1 && rc=0 || rc=$?
                        cat reports/test-output.txt
                        exit $rc
                    '''
                }
            }
        }
        stage('Generate Report') {
            steps { sh 'node scripts/jenkins-report.js' }
        }
        stage('Archive Artifacts') {
            steps { archiveArtifacts artifacts: 'reports/**', fingerprint: true }
        }
        stage('Send Report') {
            steps { sh 'node scripts/send-report.js' }
        }
    }
}
